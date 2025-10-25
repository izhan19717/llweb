# Lumara Labs Design System

This directory contains the core UI primitives and design system components for the Lumara Labs website.

## Components

### Button

A versatile button component with multiple variants and sizes.

```tsx
import { Button } from './components/ui';

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// Full width
<Button fullWidth>Full Width</Button>

// Disabled
<Button disabled>Disabled</Button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `fullWidth`: boolean (default: false)
- All standard button HTML attributes

---

### Card

A container component with optional hover effects and customizable padding.

```tsx
import { Card } from './components/ui';

// Basic card
<Card>
  <h3>Card Title</h3>
  <p>Card content</p>
</Card>

// With hover effect
<Card hover>
  <h3>Hover Card</h3>
  <p>Lifts and shows shadow on hover</p>
</Card>

// Custom padding
<Card padding="lg">
  <h3>Large Padding</h3>
</Card>
```

**Props:**
- `padding`: 'none' | 'sm' | 'md' | 'lg' (default: 'md')
- `hover`: boolean (default: false)
- `className`: string (optional)

---

### Container

A responsive container with max-width constraints and horizontal padding.

```tsx
import { Container } from './components/ui';

// Default (xl max-width)
<Container>
  <p>Content</p>
</Container>

// Custom max-width
<Container maxWidth="2xl">
  <p>Wider content</p>
</Container>
```

**Props:**
- `maxWidth`: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' (default: 'xl')
- `className`: string (optional)

---

### Section

A full-width section component with background variants and padding options.

```tsx
import { Section } from './components/ui';

// Basic section
<Section id="about">
  <h2>About Us</h2>
  <p>Content</p>
</Section>

// Dark background
<Section background="dark" padding="xl">
  <h2>Dark Section</h2>
</Section>

// Gradient background
<Section background="gradient-light">
  <h2>Gradient Section</h2>
</Section>
```

**Props:**
- `background`: 'white' | 'gray' | 'dark' | 'gradient-light' | 'gradient-dark' (default: 'white')
- `padding`: 'none' | 'sm' | 'md' | 'lg' | 'xl' (default: 'lg')
- `containerWidth`: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' (default: 'xl')
- `id`: string (optional, for anchor links)
- `className`: string (optional)

---

## Animation Variants

Pre-configured Framer Motion variants for consistent animations.

```tsx
import { fadeIn, slideUp, staggerContainer } from '../utils/animations';
import { motion } from 'framer-motion';

// Fade in
<motion.div variants={fadeIn} initial="hidden" animate="visible">
  Content
</motion.div>

// Slide up
<motion.div variants={slideUp} initial="hidden" animate="visible">
  Content
</motion.div>

// Stagger children
<motion.div variants={staggerContainer} initial="hidden" animate="visible">
  <motion.div variants={fadeIn}>Child 1</motion.div>
  <motion.div variants={fadeIn}>Child 2</motion.div>
  <motion.div variants={fadeIn}>Child 3</motion.div>
</motion.div>
```

**Available Variants:**
- `fadeIn`: Opacity 0 → 1
- `slideUp`: Slide from bottom with fade
- `scaleIn`: Scale from 0.9 → 1 with fade
- `staggerContainer`: Animates children sequentially
- `slideInLeft`: Slide from left with fade
- `slideInRight`: Slide from right with fade

---

## Theme Configuration

Access theme values programmatically:

```tsx
import { theme } from '../utils/theme';

// Colors
const primaryColor = theme.colors.primary[500]; // #22c55e

// Typography
const headingFont = theme.typography.fontFamilies.heading; // Inter

// Breakpoints
const lgBreakpoint = theme.breakpoints.lg; // 1024px

// Animation durations
const normalDuration = theme.animations.durations.normal; // 300ms
```

---

## Color Palette

### Primary Green
- 50: #f0fdf4 (lightest)
- 500: #22c55e (brand color)
- 900: #14532d (darkest)

### Neutral Gray
- 50: #f9fafb (lightest)
- 500: #6b7280 (mid gray)
- 900: #111827 (darkest)

### Navy (Dark backgrounds)
- 800: #1e293b
- 900: #0f172a

### Accent Colors
- Blue: #3b82f6
- Yellow: #fbbf24
- Red: #ef4444

### Semantic Colors
- Success: #22c55e
- Warning: #fbbf24
- Error: #ef4444
- Info: #3b82f6

---

## Typography Scale

- xs: 12px
- sm: 14px
- base: 16px
- lg: 18px
- xl: 20px
- 2xl: 24px
- 3xl: 30px
- 4xl: 36px
- 5xl: 48px
- 6xl: 64px

---

## Responsive Breakpoints

- sm: 640px (mobile landscape)
- md: 768px (tablet)
- lg: 1024px (desktop)
- xl: 1280px (large desktop)
- 2xl: 1536px (extra large)

---

## Usage Example

```tsx
import { Section, Container, Card, Button } from './components/ui';
import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from './utils/animations';

function MyComponent() {
  return (
    <Section background="gradient-light" padding="xl" id="features">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.h2 variants={fadeIn} className="text-5xl font-bold mb-8">
          Features
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div variants={fadeIn}>
            <Card hover>
              <h3 className="text-2xl font-semibold mb-4">Feature 1</h3>
              <p className="text-neutral-600 mb-4">Description</p>
              <Button variant="outline" size="sm">Learn More</Button>
            </Card>
          </motion.div>
          
          {/* More cards... */}
        </div>
      </motion.div>
    </Section>
  );
}
```
