# Product Showcase Images

This directory contains preview images for the Product Showcase section.

## Required Images

The following images should be placed in this directory:

1. **dashboard-preview.png** (1600x900px recommended)
   - Screenshot of the Risk Dashboard showing supplier risk distribution
   - Should display real-time risk metrics and visualizations

2. **alerts-preview.png** (1600x900px recommended)
   - Screenshot of Predictive Alerts interface
   - Should show Critical, Watch, and Normal tier classifications

3. **analytics-preview.png** (1600x900px recommended)
   - Screenshot of Supplier Analytics view
   - Should display historical performance metrics and trends

4. **reports-preview.png** (1600x900px recommended)
   - Screenshot of Export & Reports interface
   - Should show report generation and export options

## Image Guidelines

- **Format**: PNG or WebP for best quality
- **Dimensions**: 16:9 aspect ratio (e.g., 1600x900px)
- **File Size**: Optimize to < 500KB per image
- **Content**: Use actual product screenshots or high-fidelity mockups
- **Fallback**: If images are missing, SVG placeholders will be displayed automatically

## Optimization

Before adding images, optimize them using:
- [TinyPNG](https://tinypng.com/) for PNG compression
- [Squoosh](https://squoosh.app/) for WebP conversion
- Or use the command: `npx @squoosh/cli --webp auto images/*.png`
