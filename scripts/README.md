# Build Scripts

This directory contains utility scripts for optimizing and building the Lumara Labs website.

## Available Scripts

### optimize-images.js

Converts images to WebP format for better performance.

**Prerequisites:**
```bash
npm install --save-dev sharp
```

**Usage:**
```bash
npm run optimize-images
```

**What it does:**
- Scans `public/images/` directory
- Converts PNG/JPG images to WebP format
- Maintains original images as fallbacks
- Shows file size savings
- Skips already converted images

**Example output:**
```
✅ Converted dashboard-preview.png
   Original: 450.2KB → WebP: 285.1KB (36.7% smaller)
```

## Alternative Image Optimization Tools

If you prefer not to install Sharp, use these online tools:

### Squoosh CLI
```bash
npx @squoosh/cli --webp auto public/images/*.{png,jpg}
```

### Online Tools
- **Squoosh**: https://squoosh.app/
- **TinyPNG**: https://tinypng.com/
- **Compressor.io**: https://compressor.io/

## Adding New Scripts

When adding new build scripts:

1. Create the script in this directory
2. Add documentation here
3. Add npm script to `package.json`
4. Test thoroughly before committing

## Notes

- All scripts should be Node.js compatible
- Use ES modules or CommonJS as appropriate
- Include error handling and helpful output
- Document any dependencies required
