/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
const cloudinary = require('cloudinary').v2;

const REQUIRED_ENV = [
  'DATABASE_URL',
  'CLOUDINARY_NAME',
  'CLOUDINARY_KEY',
  'CLOUDINARY_SECRET',
];

for (const key of REQUIRED_ENV) {
  if (!process.env[key]) {
    console.error(`Missing environment variable: ${key}`);
    process.exit(1);
  }
}

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

const UPLOADS_DIR = path.join(__dirname, '..', 'public', 'uploads');

async function uploadLocalFile(localUrl, publicId) {
  if (!localUrl || !localUrl.startsWith('/uploads/')) return null;
  const filename = path.basename(localUrl);
  const fullPath = path.join(UPLOADS_DIR, filename);

  if (!fs.existsSync(fullPath)) {
    return { missing: true, filename };
  }

  const res = await cloudinary.uploader.upload(fullPath, {
    folder: 'miros-strapi',
    public_id: publicId,
    resource_type: 'auto',
    overwrite: true,
    use_filename: false,
  });

  return { missing: false, res };
}

async function main() {
  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  await client.connect();
  console.log('Connected to PostgreSQL.');

  const { rows } = await client.query(
    `SELECT id, name, hash, url, formats, provider
     FROM files
     WHERE provider = 'local' OR url LIKE '/uploads/%'
     ORDER BY id ASC`
  );

  console.log(`Found ${rows.length} local file record(s) to migrate.`);

  let migrated = 0;
  let missing = 0;
  let failed = 0;

  for (const row of rows) {
    try {
      const mainUpload = await uploadLocalFile(row.url, row.hash || `file_${row.id}`);

      if (!mainUpload) continue;
      if (mainUpload.missing) {
        console.warn(`[MISSING] id=${row.id} ${mainUpload.filename}`);
        missing++;
        continue;
      }

      const mainRes = mainUpload.res;
      let updatedFormats = row.formats;

      if (row.formats && typeof row.formats === 'object') {
        updatedFormats = { ...row.formats };
        for (const [fmtKey, fmtVal] of Object.entries(row.formats)) {
          if (fmtVal && typeof fmtVal === 'object' && typeof fmtVal.url === 'string' && fmtVal.url.startsWith('/uploads/')) {
            const fmtUpload = await uploadLocalFile(fmtVal.url, `${row.hash || `file_${row.id}`}_${fmtKey}`);
            if (fmtUpload && !fmtUpload.missing) {
              updatedFormats[fmtKey] = {
                ...fmtVal,
                url: fmtUpload.res.secure_url,
                provider: 'cloudinary',
                provider_metadata: {
                  public_id: fmtUpload.res.public_id,
                  resource_type: fmtUpload.res.resource_type,
                },
              };
            }
          }
        }
      }

      await client.query(
        `UPDATE files
         SET url = $1,
             provider = 'cloudinary',
             provider_metadata = $2,
             formats = $3
         WHERE id = $4`,
        [
          mainRes.secure_url,
          JSON.stringify({
            public_id: mainRes.public_id,
            resource_type: mainRes.resource_type,
          }),
          updatedFormats ? JSON.stringify(updatedFormats) : null,
          row.id,
        ]
      );

      migrated++;
      console.log(`[OK] (${migrated}/${rows.length}) id=${row.id} -> ${mainRes.secure_url}`);
    } catch (err) {
      failed++;
      console.error(`[ERROR] id=${row.id} (${row.name}):`, err.message);
    }
  }

  await client.end();
  console.log(`\nDone! Migrated: ${migrated}, Missing local files: ${missing}, Failed: ${failed}`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
