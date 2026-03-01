#!/usr/bin/env node
/**
 * Quick check that the API process can see ANTHROPIC_API_KEY.
 * Run inside the API container: docker compose exec api node scripts/check-api-env.js
 * Or locally: node scripts/check-api-env.js (after loading .env)
 */
require('dotenv').config();

const key = process.env.ANTHROPIC_API_KEY;
const status = key ? (key === 'user_provided' ? 'user_provided (users enter key in UI)' : 'SET') : 'MISSING';
console.log('ANTHROPIC_API_KEY:', status);
if (!key || key === 'user_provided') {
  process.exit(0);
}
// Optional: first 10 chars to confirm it's not empty garbage
console.log('Key prefix:', key.substring(0, 12) + '...');
process.exit(0);
