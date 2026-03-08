/**
 * Family Card 2.0 — Database Seed Script
 *
 * Usage: node scripts/seed.mjs
 *
 * Reads schema.sql and executes it against Supabase PostgreSQL:
 * 1. Creates `roles` table with hierarchy data (10 roles)
 * 2. Creates `users` table with indexes
 * 3. Seeds 10 dummy users (all passwords: FamilyCard2026!)
 * 4. Sets up RLS policies
 *
 * Requires: DIRECT_URL in .env.local
 */

import pg from "pg";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Load .env.local manually
function loadEnv() {
  try {
    const envPath = resolve(__dirname, "..", ".env.local");
    const content = readFileSync(envPath, "utf-8");
    const vars = {};
    for (const line of content.split("\n")) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eqIndex = trimmed.indexOf("=");
      if (eqIndex === -1) continue;
      const key = trimmed.slice(0, eqIndex).trim();
      const value = trimmed.slice(eqIndex + 1).trim();
      vars[key] = value;
    }
    return vars;
  } catch {
    console.error("Could not read .env.local");
    process.exit(1);
  }
}

const env = loadEnv();
const connectionString = env.DIRECT_URL;

if (!connectionString) {
  console.error("DIRECT_URL not found in .env.local");
  process.exit(1);
}

// Read schema.sql
const schemaPath = resolve(__dirname, "schema.sql");
const SQL = readFileSync(schemaPath, "utf-8");

async function seed() {
  console.log("🌱 Family Card 2.0 — Database Seeding");
  console.log("━".repeat(50));
  console.log(`Schema: ${schemaPath}`);
  console.log(`Connecting to: ${connectionString.replace(/:[^:@]+@/, ":****@")}`);

  const client = new pg.Client({ connectionString, ssl: { rejectUnauthorized: false } });

  try {
    await client.connect();
    console.log("✓ Connected to database\n");

    // Run the entire schema + seed SQL
    console.log("  Running schema.sql...\n");
    await client.query(SQL);
    console.log("  ✓ Schema + seed executed successfully");

    // Verify roles
    console.log("\n" + "━".repeat(50));
    console.log("📋 Verifying roles:\n");
    const rolesResult = await client.query(
      "SELECT name, label_en, hierarchy_level, can_manage_roles, scope FROM roles ORDER BY hierarchy_level"
    );

    if (rolesResult.rows.length === 0) {
      console.log("  ⚠ No roles found!");
    } else {
      console.log(`  Found ${rolesResult.rows.length} roles:\n`);
      for (const row of rolesResult.rows) {
        const manages = row.can_manage_roles.length > 0
          ? row.can_manage_roles.join(", ")
          : "(none)";
        console.log(`  L${row.hierarchy_level} ${row.name.padEnd(16)} ${row.label_en.padEnd(30)} scope=${row.scope.padEnd(10)} manages=[${manages}]`);
      }
    }

    // Verify users
    console.log("\n" + "━".repeat(50));
    console.log("📋 Verifying users:\n");
    const usersResult = await client.query(
      "SELECT email, full_name, role, district_id, upazila_id, is_active FROM users ORDER BY created_at"
    );

    if (usersResult.rows.length === 0) {
      console.log("  ⚠ No users found!");
    } else {
      console.log(`  Found ${usersResult.rows.length} users:\n`);
      for (const row of usersResult.rows) {
        const status = row.is_active ? "✓" : "✗";
        const geo = row.district_id
          ? `d:${row.district_id}${row.upazila_id ? `/u:${row.upazila_id}` : ""}`
          : "national";
        console.log(`  ${status} ${row.email.padEnd(38)} ${row.role.padEnd(15)} ${geo.padEnd(12)} ${row.full_name}`);
      }
    }

    console.log("\n✅ Seeding complete!");
    console.log("\nAll passwords: FamilyCard2026!");

  } catch (err) {
    console.error("\n❌ Seeding failed:", err.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

seed();
