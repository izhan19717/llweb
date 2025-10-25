# Animation System Usage Guide

This document provides examples of how to use the scroll animation system implemented for the Lumara Labs website.

## Table of Contents
1. [Basic Scroll Animations](#basic-scroll-animations)
2. [Parallax Effects](#parallax-effects)
3. [Custom Hooks](#custom-hooks)
4. [Performance Optimization](#performance-optimization)
5. [Animation Variants](#animation-variants)

## Basic Scroll Animations

### Using ScrollReveal Component

The `ScrollReveal` component is the simplest way to add scroll-triggered animations:

```tsx
import { ScrollReveal } from '../components';
import { fadeIn, slideUp } from '../utils/animations';

// Basic fade in
<ScrollReveal>
  <div>This content will fade in when scrolled into view</div>
</ScrollReveal>

// With custom variant
<ScrollReveal variants={slideUp}>
  <div>This content will slide up when scrolled into view</div>
</ScrollReveal>

// With delay
<ScrollReveal delay={0.2}>
  <div>This content will fade in with a 0.2s delay</div>
</ScrollReveal>
```

### Using Framer Motion Directly

For more control, use Framer Motion's `whileInView` prop:

```tsx
import { motion } from 'framer-motion';
import { fadeIn, viewportSettings } from '../utils/animations';

<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={viewportSettings}
  variants={fadeIn}
>
  Content here
</motion.div>
```

## Parallax Effects

### Vertical Parallax

```tsx
import { ParallaxWrapper } from '../components';

<ParallaxWrapper speed={0.5}>
  <div>This content moves slower than scroll speed</div>
</ParallaxWrapper>

// Faster parallax
<ParallaxWrapper speed={1.5}>
  <div>This content moves faster than scroll speed</div>
</ParallaxWrapper>
```

### Horizontal Parallax

```tsx
import { ParallaxWrapperHorizontal } from '../components';

<ParallaxWrapperHorizontal speed={0.3}>
  <div>This content moves horizontally as you scroll</div>
</ParallaxWrapperHorizontal>
```

### Scale Parallax

```tsx
import { ParallaxScale } from '../components';

<ParallaxScale scaleRange={[0.8, 1.2]}>
  <div>This content scales as you scroll</div>
</ParallaxScale>
```

### Opacity Parallax

```tsx
import { ParallaxOpacity } from '../components';

<ParallaxOpacity opacityRange={[0, 1]}>
  <div>This content fades in as you scroll</div>
</ParallaxOpacity>
```

## Custom Hooks

### useScrollAnimation

```tsx
import { useScrollAnimation } from '../hooks';

const MyComponent = () => {
  const { ref, isVisible } = useScrollAnimation({
    threshold: 0.2,
    rootMargin: '-100px',
    triggerOnce: true,
  });

  return (
    <div ref={ref}>
      {isVisible && <div>Content is visible!</div>}
    </div>
  );
};
```

### useParallax

```tsx
import { useParallax } from '../hooks';
import { motion } from 'framer-motion';

const MyComponent = () => {
  const { y } = useParallax({ speed: 0.5, offset: 0 });

  return (
    <motion.div style={{ y }}>
      Parallax content
    </motion.div>
  );
};
```

### useScrollProgress

```tsx
import { useScrollProgress } from '../hooks';

const MyComponent = () => {
  const progress = useScrollProgress();

  return (
    <div>
      Scroll progress: {Math.round(progress * 100)}%
    </div>
  );
};
```

## Performance Optimization

### Check User Preferences

```tsx
import { prefersReducedMotion, getAnimationConfig } from '../utils/performanceOptimization';

const MyComponent = () => {
  const reducedMotion = prefersReducedMotion();
  const config = getAnimationConfig();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : config.duration }}
    >
      Content
    </motion.div>
  );
};
```

### Throttle Scroll Events

```tsx
import { throttle } from '../utils/performanceOptimization';
import { useEffect } from 'react';

const MyComponent = () => {
  useEffect(() => {
    const handleScroll = throttle(() => {
      console.log('Scroll event');
    }, 100);

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return <div>Content</div>;
};
```

## Animation Variants

### Available Variants

```tsx
import {
  fadeIn,
  slideUp,
  slideInLeft,
  slideInRight,
  slideInBottom,
  slideInTop,
  scaleIn,
  zoomIn,
  rotateIn,
  bounceIn,
  blurIn,
} from '../utils/animations';

// Use any variant with motion components
<motion.div variants={fadeIn} initial="hidden" whileInView="visible">
  Content
</motion.div>
```

### Stagger Animations

```tsx
import { staggerContainer, fadeIn } from '../utils/animations';

<motion.div
  variants={staggerContainer}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
>
  <motion.div variants={fadeIn}>Item 1</motion.div>
  <motion.div variants={fadeIn}>Item 2</motion.div>
  <motion.div variants={fadeIn}>Item 3</motion.div>
</motion.div>
```

### Custom Stagger Timing

```tsx
import { staggerContainerFast, staggerContainerSlow } from '../utils/animations';

// Fast stagger (0.05s between items)
<motion.div variants={staggerContainerFast}>
  {items.map(item => <motion.div key={item.id} variants={fadeIn}>{item.name}</motion.div>)}
</motion.div>

// Slow stagger (0.2s between items)
<motion.div variants={staggerContainerSlow}>
  {items.map(item => <motion.div key={item.id} variants={fadeIn}>{item.name}</motion.div>)}
</motion.div>
```

## Best Practices

1. **Use `viewport={{ once: true }}`** for most animations to prevent re-triggering on scroll up
2. **Keep animations subtle** - duration should typically be 0.3s - 0.6s
3. **Respect user preferences** - always check `prefersReducedMotion()`
4. **Optimize for performance** - use `will-change` CSS property sparingly
5. **Test on low-end devices** - use `getPerformanceTier()` to adjust animations
6. **Use stagger animations** for lists and grids to create visual hierarchy
7. **Combine animations** - use multiple effects together for rich interactions

## Common Patterns

### Section Header Animation

```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6 }}
  className="text-center mb-16"
>
  <h2>Section Title</h2>
  <p>Section description</p>
</motion.div>
```

### Grid Animation

```tsx
<motion.div
  variants={staggerContainer}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true }}
  className="grid grid-cols-3 gap-6"
>
  {items.map(item => (
    <motion.div key={item.id} variants={fadeIn}>
      <Card>{item.content}</Card>
    </motion.div>
  ))}
</motion.div>
```

### Hero Section with Parallax

```tsx
const { scrollY } = useScroll();
const y = useTransform(scrollY, [0, 300], [0, 100]);
const opacity = useTransform(scrollY, [0, 300], [1, 0]);

<motion.div style={{ y, opacity }}>
  <h1>Hero Title</h1>
</motion.div>
```
