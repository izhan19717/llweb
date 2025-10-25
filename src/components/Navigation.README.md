# Navigation Component

A fully-featured, accessible navigation component with smooth scrolling, mobile menu, and active section highlighting.

## Features

### ✅ Sticky Navigation Bar
- Fixed position at the top of the page
- Smooth entrance animation on page load
- Maintains visibility while scrolling

### ✅ Scroll-Triggered Shadow Effect
- Subtle shadow appears when user scrolls down
- Backdrop blur effect for modern glass-morphism look
- Smooth transition between states

### ✅ Smooth Scroll Behavior
- Click navigation links to smoothly scroll to sections
- Accounts for fixed header offset (80px)
- Prevents default anchor behavior for better UX

### ✅ Active Section Highlighting
- Automatically detects which section is in view
- Highlights the corresponding navigation link
- Animated underline indicator with spring physics
- Updates in real-time as user scrolls

### ✅ Mobile Hamburger Menu
- Responsive hamburger icon for mobile devices
- Slide-in drawer animation from the right
- Backdrop overlay with blur effect
- Smooth spring-based animations

### ✅ Accessibility Features
- Keyboard navigation support (Tab, Enter, Escape)
- ARIA labels and attributes for screen readers
- Focus indicators on all interactive elements
- Proper semantic HTML structure
- `aria-current` for active section
- `aria-expanded` for menu state
- `role="dialog"` and `aria-modal` for mobile menu

### ✅ CTA Button
- Green gradient styling matching brand
- Prominent placement in navigation
- Scrolls to contact section on click
- Full-width on mobile for better touch targets

## Usage

```tsx
import { Navigation } from './components/Navigation';
import type { NavigationSection } from './types/navigation';

const sections: NavigationSection[] = [
  { id: 'hero', label: 'Home', href: '#hero' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

function App() {
  return (
    <>
      <Navigation sections={sections} />
      {/* Your page sections */}
    </>
  );
}
```

## Props

### `sections` (required)
Array of navigation sections with the following structure:

```typescript
interface NavigationSection {
  id: string;      // Unique identifier for the section
  label: string;   // Display text in navigation
  href: string;    // Anchor link (e.g., '#hero')
}
```

## Responsive Behavior

### Desktop (≥768px)
- Horizontal navigation links
- CTA button visible
- Hover effects on links
- Active section underline indicator

### Mobile (<768px)
- Hamburger menu icon
- Slide-in drawer from right
- Full-screen overlay
- Stacked navigation links
- Full-width CTA button at bottom

## Keyboard Navigation

- **Tab**: Navigate through links and buttons
- **Enter/Space**: Activate links and buttons
- **Escape**: Close mobile menu

## Styling

The component uses Tailwind CSS classes and follows the design system:
- Primary green color for branding and CTAs
- Neutral grays for text and backgrounds
- Smooth transitions and animations
- Consistent spacing and typography

## Technical Details

### State Management
- `isScrolled`: Tracks scroll position for shadow effect
- `isMobileMenuOpen`: Controls mobile menu visibility
- `activeSection`: Tracks currently visible section

### Effects
- Scroll listener for shadow effect
- Scroll listener for active section detection
- Escape key listener for mobile menu
- Body scroll lock when mobile menu is open

### Animations
- Framer Motion for smooth animations
- Spring physics for natural movement
- AnimatePresence for enter/exit animations
- Layout animations for active indicator

## Requirements Met

- ✅ 1.3: Sticky navigation with logo and menu items
- ✅ 7.4: Mobile hamburger menu with slide-in drawer
- ✅ 11.3: Keyboard navigation and accessibility features
