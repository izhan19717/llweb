/**
 * Image Optimization Script
 * 
 * This script helps optimize images for web performance:
 * - Converts images to WebP format
 * - Maintains original images as fallbacks
 * - Provides compression recommendations
 * 
 * Usage:
 * 1. Install sharp: npm install --save-dev sharp
 * 2. Run: node scripts/optimize-images.js
 * 
 * Note: This is a helper script. For production, consider using:
 * - Squoosh CLI: npx @squoosh/cli --webp auto public/images/*.{png,jpg}
 * - Sharp: npm install sharp (then use this script)
 * - Online tools: TinyPNG, Squoosh.app
 */

const fs = require('fs');
const path = require('path');

const IMAGES_DIR = path.join(__dirname, '../public/images');
const SUPPORTED_FORMATS = ['.png', '.jpg', '.jpeg'];

console.log('🖼️  Image Optimization Helper\n');
console.log('This script helps you optimize images for better performance.\n');

// Check if sharp is installed
let sharp;
try {
  sharp = require('sharp');
  console.log('✅ Sharp is installed. Ready to convert images.\n');
} catch (e) {
  console.log('⚠️  Sharp is not installed.');
  console.log('   Install it with: npm install --save-dev sharp\n');
  console.log('   Or use online tools:');
  console.log('   - Squoosh: https://squoosh.app/');
  console.log('   - TinyPNG: https://tinypng.com/\n');
  process.exit(0);
}

// Get all image files
function getImageFiles(dir) {
  const files = [];
  
  if (!fs.existsSync(dir)) {
    console.log(`❌ Directory not found: ${dir}`);
    return files;
  }

  const items = fs.readdirSync(dir);
  
  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      files.push(...getImageFiles(fullPath));
    } else {
      const ext = path.extname(item).toLowerCase();
      if (SUPPORTED_FORMATS.includes(ext)) {
        files.push(fullPath);
      }
    }
  });
  
  return files;
}

// Convert image to WebP
async function convertToWebP(imagePath) {
  const ext = path.extname(imagePath);
  const webpPath = imagePath.replace(ext, '.webp');
  
  // Skip if WebP already exists
  if (fs.existsSync(webpPath)) {
    console.log(`⏭️  Skipping ${path.basename(imagePath)} (WebP already exists)`);
    return;
  }
  
  try {
    const info = await sharp(imagePath)
      .webp({ quality: 85 })
      .toFile(webpPath);
    
    const originalSize = fs.statSync(imagePath).size;
    const webpSize = info.size;
    const savings = ((originalSize - webpSize) / originalSize * 100).toFixed(1);
    
    console.log(`✅ Converted ${path.basename(imagePath)}`);
    console.log(`   Original: ${(originalSize / 1024).toFixed(1)}KB → WebP: ${(webpSize / 1024).toFixed(1)}KB (${savings}% smaller)\n`);
  } catch (error) {
    console.log(`❌ Failed to convert ${path.basename(imagePath)}: ${error.message}\n`);
  }
}

// Main function
async function optimizeImages() {
  const imageFiles = getImageFiles(IMAGES_DIR);
  
  if (imageFiles.length === 0) {
    console.log('No images found to optimize.');
    return;
  }
  
  console.log(`Found ${imageFiles.length} image(s) to process:\n`);
  
  for (const imagePath of imageFiles) {
    await convertToWebP(imagePath);
  }
  
  console.log('✨ Image optimization complete!\n');
  console.log('Next steps:');
  console.log('1. Review the generated WebP images');
  console.log('2. Keep original images as fallbacks');
  console.log('3. The ResponsiveImage component will automatically use WebP when available\n');
}

// Run the script
optimizeImages().catch(console.error);
