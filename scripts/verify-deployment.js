#!/usr/bin/env node

/**
 * Deployment Verification Script
 * 
 * This script performs basic checks to verify the deployment is ready.
 * Run before deploying to catch common issues.
 */

import { existsSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  bold: '\x1b[1m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkmark() {
  return `${colors.green}✓${colors.reset}`;
}

function crossmark() {
  return `${colors.red}✗${colors.reset}`;
}

function warning() {
  return `${colors.yellow}⚠${colors.reset}`;
}

let hasErrors = false;
let hasWarnings = false;

log('\n🚀 Deployment Verification\n', 'bold');

// Check 1: Required files exist
log('Checking required files...', 'blue');
const requiredFiles = [
  'package.json',
  'vite.config.ts',
  'index.html',
  'src/main.tsx',
  'src/App.tsx',
  '.env.example',
];

requiredFiles.forEach(file => {
  const filePath = join(rootDir, file);
  if (existsSync(filePath)) {
    log(`  ${checkmark()} ${file}`);
  } else {
    log(`  ${crossmark()} ${file} - MISSING`, 'red');
    hasErrors = true;
  }
});

// Check 2: Deployment configuration files
log('\nChecking deployment configurations...', 'blue');
const deploymentFiles = [
  { file: 'vercel.json', required: false },
  { file: 'netlify.toml', required: false },
  { file: '.github/workflows/deploy.yml', required: false },
];

let hasDeploymentConfig = false;
deploymentFiles.forEach(({ file, required }) => {
  const filePath = join(rootDir, file);
  if (existsSync(filePath)) {
    log(`  ${checkmark()} ${file}`);
    hasDeploymentConfig = true;
  } else if (required) {
    log(`  ${crossmark()} ${file} - MISSING`, 'red');
    hasErrors = true;
  } else {
    log(`  ${warning()} ${file} - Optional`, 'yellow');
  }
});

if (!hasDeploymentConfig) {
  log(`  ${warning()} No deployment configuration found (vercel.json or netlify.toml)`, 'yellow');
  hasWarnings = true;
}

// Check 3: Package.json scripts
log('\nChecking package.json scripts...', 'blue');
const packageJsonPath = join(rootDir, 'package.json');
if (existsSync(packageJsonPath)) {
  const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf-8'));
  const requiredScripts = ['build', 'dev', 'preview'];
  
  requiredScripts.forEach(script => {
    if (packageJson.scripts && packageJson.scripts[script]) {
      log(`  ${checkmark()} npm run ${script}`);
    } else {
      log(`  ${crossmark()} npm run ${script} - MISSING`, 'red');
      hasErrors = true;
    }
  });
}

// Check 4: Environment variables template
log('\nChecking environment variables...', 'blue');
const envExamplePath = join(rootDir, '.env.example');
if (existsSync(envExamplePath)) {
  const envExample = readFileSync(envExamplePath, 'utf-8');
  const requiredVars = [
    'VITE_EMAILJS_SERVICE_ID',
    'VITE_EMAILJS_TEMPLATE_ID',
    'VITE_EMAILJS_PUBLIC_KEY',
  ];
  
  requiredVars.forEach(varName => {
    if (envExample.includes(varName)) {
      log(`  ${checkmark()} ${varName}`);
    } else {
      log(`  ${warning()} ${varName} - Not in .env.example`, 'yellow');
      hasWarnings = true;
    }
  });
} else {
  log(`  ${crossmark()} .env.example not found`, 'red');
  hasErrors = true;
}

// Check 5: Build output directory
log('\nChecking build configuration...', 'blue');
const viteConfigPath = join(rootDir, 'vite.config.ts');
if (existsSync(viteConfigPath)) {
  const viteConfig = readFileSync(viteConfigPath, 'utf-8');
  if (viteConfig.includes("outDir: 'dist'") || viteConfig.includes('outDir:"dist"')) {
    log(`  ${checkmark()} Output directory configured (dist)`);
  } else {
    log(`  ${warning()} Output directory might not be 'dist'`, 'yellow');
    hasWarnings = true;
  }
}

// Check 6: Public assets
log('\nChecking public assets...', 'blue');
const publicDir = join(rootDir, 'public');
if (existsSync(publicDir)) {
  log(`  ${checkmark()} public/ directory exists`);
  
  const importantAssets = ['robots.txt', 'sitemap.xml'];
  importantAssets.forEach(asset => {
    const assetPath = join(publicDir, asset);
    if (existsSync(assetPath)) {
      log(`  ${checkmark()} ${asset}`);
    } else {
      log(`  ${warning()} ${asset} - Missing (recommended for SEO)`, 'yellow');
      hasWarnings = true;
    }
  });
} else {
  log(`  ${warning()} public/ directory not found`, 'yellow');
  hasWarnings = true;
}

// Check 7: TypeScript configuration
log('\nChecking TypeScript configuration...', 'blue');
const tsconfigPath = join(rootDir, 'tsconfig.json');
if (existsSync(tsconfigPath)) {
  log(`  ${checkmark()} tsconfig.json exists`);
} else {
  log(`  ${crossmark()} tsconfig.json - MISSING`, 'red');
  hasErrors = true;
}

// Summary
log('\n' + '='.repeat(50), 'blue');
if (hasErrors) {
  log('\n❌ Deployment verification FAILED', 'red');
  log('Please fix the errors above before deploying.\n', 'red');
  process.exit(1);
} else if (hasWarnings) {
  log('\n⚠️  Deployment verification passed with warnings', 'yellow');
  log('Consider addressing the warnings above.\n', 'yellow');
  process.exit(0);
} else {
  log('\n✅ Deployment verification PASSED', 'green');
  log('Your project is ready to deploy!\n', 'green');
  process.exit(0);
}
