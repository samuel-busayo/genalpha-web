// Applies migration via Supabase Management API
const fs = require('fs');
const path = require('path');

// Project ref from the Supabase URL
const PROJECT_REF = 'imgojnedzkyjwpcnhgfe';
// Use the service role key (sb_secret format)
const SERVICE_KEY = 'sb_secret_eRYpNiv280CP8taCtSk1sw_3PZSufUc';

async function run() {
  const sql = fs.readFileSync(
    path.join(__dirname, '../supabase/migrations/001_initial_schema.sql'),
    'utf-8'
  );

  console.log('Applying migration via Supabase REST API...');

  const response = await fetch(
    `https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SERVICE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: sql }),
    }
  );

  const result = await response.json();

  if (!response.ok) {
    console.error('❌ Migration failed:', JSON.stringify(result, null, 2));
    process.exit(1);
  }

  console.log('✅ Migration applied successfully');
  console.log(JSON.stringify(result, null, 2));
}

run().catch((err) => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
