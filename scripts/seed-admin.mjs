/**
 * GenAlpha EdTech — Admin Password Hash Generator
 *
 * Run this script to generate the bcrypt hash for the admin password.
 * Then paste the output into supabase/seed.sql before running it.
 *
 * Usage:
 *   node scripts/seed-admin.mjs
 */

import bcrypt from "bcryptjs";

const PASSWORD = "@GenAlpha123";
const SALT_ROUNDS = 12;

const hash = await bcrypt.hash(PASSWORD, SALT_ROUNDS);

console.log("\n✅ Admin Password Hash Generated\n");
console.log("Email   :", "genalphaedtechltd@gmail.com");
console.log("Password:", PASSWORD);
console.log("Hash    :", hash);
console.log(
  "\n📋 Paste this hash into supabase/seed.sql replacing $REPLACE_WITH_BCRYPT_HASH\n"
);
