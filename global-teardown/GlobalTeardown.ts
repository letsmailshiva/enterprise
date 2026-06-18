import fs from 'fs';
import path from 'path';

export default async function globalTeardown() {
  const artifactsDir = path.resolve(process.cwd(), 'enterprise-playwright-framework', 'artifacts');
  if (fs.existsSync(artifactsDir)) {
    // keep artifacts for CI analysis
  }
}
