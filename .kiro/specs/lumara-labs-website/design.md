# Design Document

## Overview

The Lumara Labs website is a modern, single-page application (SPA) designed to showcase the company's AI-powered supply chain intelligence platform and its flagship product, Supplier IQ. The site employs a sophisticated design system with green accent colors that convey growth, innovation, and trust—critical for attracting investors and early customers during the MVP phase.

**Design Philosophy:**
- **Professional yet approachable:** Balance startup energy with enterprise credibility
- **Data-driven storytelling:** Use visualizations and metrics to demonstrate value
- **Conversion-focused:** Clear CTAs guiding visitors toward contact and engagement
- **Performance-first:** Fast loading, smooth animations, optimized for all devices

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend Layer"
        REACT[React 18 + TypeScript]
        VITE[Vite Build System]
        ROUTER[React Router]
    end
    
    subgraph "UI Components"
        HERO[Hero Section]
        PROBLEM[Problem Statement]
        SOLUTION[Solution Overview]
        PRODUCT[Product Showcase]
        TECH[Technology Stack]
        MARKET[Market Opportunity]
        TEAM[Team Section]
        CONTACT[Contact Form]
    end
    
    subgraph "Design System"
        THEME[Theme Provider]
        COLORS[Color Palette]
        TYPO[Typography]
        MOTION[Animation System]
    end
    
    subgraph "External Services"
        EMAIL[Email Service - EmailJS/Resend]
        ANALYTICS[Analytics - Plausible/GA4]
    end
    
    REACT --> ROUTER
    ROUTER --> HERO
    ROUTER --> PROBLEM
    ROUTER --> SOLUTION
    ROUTER --> PRODUCT
    ROUTER --> TECH
    ROUTER --> MARKET
    ROUTER --> TEAM
    ROUTER --> CONTACT
    
    THEME --> COLORS
    THEME --> TYPO
    THEME --> MOTION
    
    CONTACT --> EMAIL
    REACT --> ANALYTICS
```

### Technology Stack

**Frontend Framework:**
- React 18 with TypeScript for type safety and modern development
- Vite for lightning-fast development and optimized production builds
- React Router for smooth navigation and deep linking

**Styling & Design:**
- Tailwind CSS for utility-first styling and rapid development
- Framer Motion for smooth, professional animations
- Headless UI for accessible, unstyled component primitives
- Custom design tokens for consistent theming

**UI Components:**
- React Icons for consistent iconography
- Recharts or Chart.js for data visualizations
- React Intersection Observer for scroll-triggered animations
- React Helmet for SEO optimization

**Form Handling:**
- React Hook Form for efficient form management
- Zod for schema validation
- EmailJS or Resend for contact form submissions

**Deployment:**
- Vercel or Netlify for hosting (automatic deployments from Git)
- Cloudflare CDN for global performance
- GitHub Actions for CI/CD

## Components and Interfaces

### 1. Navigation Component

**Purpose:** Sticky navigation bar with smooth scrolling to sections

```typescript
interface NavigationProps {
  logo: string;
  sections: NavigationSection[];
  ctaButton: CTAButton;
}

interface NavigationSection {
  id: string;
  label: string;
  href: string;
}

interface CTAButton {
  label: string;
  action: () => void;
}
```

**Design Specifications:**
- Height: 80px on desktop, 64px on mobile
- Background: White with subtle shadow on scroll
- Logo: Lumara Labs logo (lumaralabs2.png) at 180px width
- Navigation links: Right-aligned, 16px font, smooth scroll behavior
- CTA button: Green gradient, prominent placement
- Mobile: Hamburger menu with slide-in drawer

---

### 2. Hero Section

**Purpose:** Immediate impact with value proposition and visual interest

```typescript
interface HeroProps {
  headline: string;
  subheadline: string;
  ctaPrimary: CTAButton;
  ctaSecondary?: CTAButton;
  backgroundAnimation: AnimationConfig;
}
```

**Design Specifications:**
- Full viewport height (100vh)
- Background: Dark gradient (navy to deep green) with animated particles/network visualization
- Headline: 64px font, bold, white text
  - "Illuminate Your Supply Chain with AI"
- Subheadline: 24px font, light gray
  - "Predict supplier failures 30-90 days before they disrupt your production"
- Primary CTA: "Request Demo" - Green gradient button, 56px height
- Secondary CTA: "Learn More" - Outline button, scrolls to solution section
- Animated elements: Floating supply chain network nodes, subtle parallax effect

**Content:**
```
Headline: "Illuminate Your Supply Chain with AI"
Subheadline: "Starting with supplier risk intelligence. Expanding to demand forecasting, inventory optimization, and beyond."
Primary CTA: "Get Early Access"
Secondary CTA: "See How It Works"
```

---

### 3. Problem Statement Section

**Purpose:** Establish pain points that resonate with target audience

```typescript
interface ProblemSectionProps {
  title: string;
  statistics: Statistic[];
  painPoints: PainPoint[];
}

interface Statistic {
  value: string;
  label: string;
  source?: string;
}

interface PainPoint {
  icon: string;
  title: string;
  description: string;
}
```

**Design Specifications:**
- Background: White
- Layout: Grid of 3 statistics at top, followed by 4 pain point cards
- Statistics: Large numbers (72px) in green, labels below
- Pain point cards: Icon, title, description with subtle hover effect

**Content:**
```
Title: "The $184M Problem Mid-Market Manufacturers Face"

Statistics:
- "90%" - "of companies experienced supply chain disruptions in 2024"
- "$184M" - "average annual loss from supplier disruptions"
- "74%" - "still rely on manual supplier assessment"

Pain Points:
1. Reactive Firefighting
   - Constantly surprised by supplier failures, scrambling for alternatives
   
2. Limited Visibility
   - Managing 100-500 suppliers in spreadsheets without predictive insights
   
3. Enterprise Solutions Too Complex
   - $100K+ platforms take 6-12 months to implement
   
4. Regulatory Pressure
   - CSDDD, CSRD compliance requirements without proper tools
```

---

### 4. Solution Overview Section

**Purpose:** Introduce Supplier IQ as the answer

```typescript
interface SolutionSectionProps {
  title: string;
  description: string;
  features: Feature[];
  productDemo: ProductDemoConfig;
}

interface Feature {
  icon: string;
  title: string;
  description: string;
}
```

**Design Specifications:**
- Background: Light green gradient (very subtle)
- Layout: Left side text, right side animated product preview
- Features: 4 key features with icons in a 2x2 grid
- Product demo: Animated dashboard mockup or video

**Content:**
```
Title: "Meet Supplier IQ: Predictive Intelligence for Your Supply Chain"

Description: "Know which suppliers will fail 30-90 days before it happens—without enterprise complexity or cost."

Features:
1. Instant Data Ingestion
   - Simple CSV upload, no IT integration required
   
2. AI-Powered Risk Analysis
   - Ensemble ML models analyze supplier patterns
   
3. Predictive Alerts
   - 30-90 day advance warning of supplier failures
   
4. Actionable Dashboard
   - Real-time risk scores across your entire portfolio
```

---

### 5. Product Showcase Section

**Purpose:** Deep dive into product capabilities with visual proof

```typescript
interface ProductShowcaseProps {
  title: string;
  tabs: ProductTab[];
}

interface ProductTab {
  id: string;
  label: string;
  content: TabContent;
}

interface TabContent {
  description: string;
  image: string;
  benefits: string[];
}
```

**Design Specifications:**
- Background: White
- Layout: Tabbed interface showing different product views
- Tabs: Dashboard, Risk Alerts, Supplier Analytics, Reports
- Each tab: Screenshot/mockup on left, benefits list on right
- Interactive: Click tabs to switch views with smooth transitions

**Content:**
```
Title: "See Supplier IQ in Action"

Tabs:
1. Risk Dashboard
   - Real-time supplier risk distribution
   - Value-at-risk calculations
   - Temporal trend analysis
   
2. Predictive Alerts
   - Critical, Watch, and Normal tier classifications
   - SHAP explanations for each prediction
   - Recommended actions
   
3. Supplier Analytics
   - Historical performance metrics
   - Delay patterns and volatility
   - Supplier comparison tools
   
4. Export & Reports
   - CSV/Excel exports
   - Executive summaries
   - Automated weekly reports
```

---

### 6. Technology Stack Section

**Purpose:** Build credibility with technical sophistication

```typescript
interface TechStackProps {
  title: string;
  description: string;
  technologies: TechCategory[];
}

interface TechCategory {
  category: string;
  items: TechItem[];
}

interface TechItem {
  name: string;
  logo: string;
  description: string;
}
```

**Design Specifications:**
- Background: Dark (navy) with green accents
- Layout: Grid of technology logos with hover effects
- Categories: ML/AI, Backend, Frontend, Infrastructure
- Interactive: Hover reveals technology description

**Content:**
```
Title: "Built on Proven Technology"

Categories:
1. ML & AI
   - XGBoost, LightGBM, CatBoost
   - SHAP for explainability
   - Adaptive ensemble models
   
2. Backend
   - FastAPI (Python)
   - PostgreSQL 15
   - Redis cache
   
3. Frontend
   - React 18 + TypeScript
   - Plotly.js visualizations
   - TanStack Query
   
4. Infrastructure
   - Docker containers
   - Cloud-agnostic deployment
   - SOC 2 compliance roadmap
```

---

### 7. Market Opportunity Section

**Purpose:** Show investors the massive opportunity

```typescript
interface MarketSectionProps {
  title: string;
  marketSize: MarketData;
  growth: GrowthMetrics;
  validation: ValidationPoint[];
}

interface MarketData {
  tam: string;
  sam: string;
  som: string;
}
```

**Design Specifications:**
- Background: White
- Layout: Large numbers with visual market size diagram
- Growth chart: Line graph showing market trajectory
- Validation: Logos/names of funded competitors

**Content:**
```
Title: "A $15B Market Opportunity"

Market Size:
- TAM: $15.33B by 2031 (15.8% CAGR)
- SAM: $400M-$500M (mid-market manufacturers)
- SOM: $50M-$150M (5-year target)

Validation:
- Interos: $1B valuation, $204M raised
- Everstream: $74M raised
- Prewave: $87M raised
- Coupa acquired for $8.2B
```

---

### 8. Pricing Preview Section

**Purpose:** Show affordability vs. enterprise solutions

```typescript
interface PricingSectionProps {
  title: string;
  tiers: PricingTier[];
  comparison: ComparisonData;
}

interface PricingTier {
  name: string;
  price: string;
  features: string[];
  cta: CTAButton;
}
```

**Design Specifications:**
- Background: Light gray
- Layout: 3 pricing cards (Starter, Professional, Enterprise)
- Comparison: Table showing Supplier IQ vs. Enterprise solutions
- Emphasis: Professional tier highlighted as "Most Popular"

**Content:**
```
Title: "Enterprise Intelligence, Mid-Market Pricing"

Tiers:
1. Starter - $3,000/month
   - Up to 100 suppliers
   - 5 users
   - Email support
   
2. Professional - $6,000/month (POPULAR)
   - Up to 500 suppliers
   - 15 users
   - Priority support
   
3. Enterprise - $10,000/month
   - Unlimited suppliers
   - Unlimited users
   - Dedicated CSM
   - API access

Comparison:
- Supplier IQ: $36K-$120K/year, Days to deploy
- Enterprise Solutions: $100K-$500K+/year, 6-18 months to deploy
```

---

### 9. Team Section

**Purpose:** Build trust with founder credibility

```typescript
interface TeamSectionProps {
  title: string;
  founder: TeamMember;
  advisors?: TeamMember[];
}

interface TeamMember {
  name: string;
  title: string;
  photo: string;
  bio: string;
  linkedin?: string;
}
```

**Design Specifications:**
- Background: White
- Layout: Founder profile prominent, advisors below
- Photo: Professional headshot, circular crop
- Bio: 2-3 sentences highlighting relevant experience

**Content:**
```
Title: "Built by Someone Who's Lived the Problem"

Founder:
- Name: [Your Name]
- Title: CEO & Founder
- Bio: "Former Schneider Electric supply chain professional who experienced firsthand the pain of supplier disruptions. Built Supplier IQ's complete ML pipeline and platform to solve the $184M problem mid-market manufacturers face daily."
- LinkedIn: [Your LinkedIn]

(Advisors section can be added as team grows)
```

---

### 10. Contact Section

**Purpose:** Convert visitors into leads

```typescript
interface ContactSectionProps {
  title: string;
  description: string;
  form: ContactForm;
  contactInfo: ContactInfo;
}

interface ContactForm {
  fields: FormField[];
  submitButton: CTAButton;
  successMessage: string;
}

interface FormField {
  name: string;
  type: string;
  label: string;
  required: boolean;
  validation: ValidationRule;
}

interface ContactInfo {
  email: string;
  social?: SocialLink[];
}
```

**Design Specifications:**
- Background: Dark green gradient
- Layout: Form on left, contact info on right
- Form: Clean, minimal design with validation
- Success state: Thank you message with next steps

**Content:**
```
Title: "Get Early Access to Supplier IQ"

Description: "Join forward-thinking manufacturers who are making supplier failures predictable and preventable."

Form Fields:
- Full Name (required)
- Email (required)
- Company Name (required)
- Company Size (dropdown: <$50M, $50M-$250M, $250M-$500M, >$500M)
- Number of Suppliers (dropdown: <100, 100-300, 300-500, >500)
- Message (optional)

Contact Info:
- Email: info@lumaralabs.eu
- (Social links if available)

Success Message: "Thank you! We'll be in touch within 24 hours to schedule your personalized demo."
```

---

### 11. Footer Component

**Purpose:** Navigation, legal, and social links

```typescript
interface FooterProps {
  logo: string;
  navigation: FooterNav[];
  legal: LegalLink[];
  social: SocialLink[];
  copyright: string;
}
```

**Design Specifications:**
- Background: Dark navy
- Layout: 4 columns (Company, Product, Resources, Contact)
- Logo: Lumara Labs logo in white/light version
- Links: Light gray text, green on hover

**Content:**
```
Company:
- About Us
- Team
- Careers (future)

Product:
- Supplier IQ
- Features
- Pricing
- Roadmap

Resources:
- Blog (future)
- Case Studies (future)
- Documentation (future)

Contact:
- info@lumaralabs.eu
- Request Demo

Legal:
- Privacy Policy
- Terms of Service

Copyright: "© 2025 Lumara Labs. All rights reserved."
```

---

## Data Models

### Theme Configuration

```typescript
interface ThemeConfig {
  colors: ColorPalette;
  typography: TypographySystem;
  spacing: SpacingScale;
  breakpoints: Breakpoints;
  animations: AnimationConfig;
}

interface ColorPalette {
  primary: {
    50: string;   // Lightest green
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;  // Main green
    600: string;
    700: string;
    800: string;
    900: string;  // Darkest green
  };
  neutral: {
    50: string;   // Near white
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;  // Mid gray
    600: string;
    700: string;
    800: string;
    900: string;  // Near black
  };
  accent: {
    blue: string;
    yellow: string;
    red: string;
  };
  semantic: {
    success: string;
    warning: string;
    error: string;
    info: string;
  };
}
```

**Recommended Color Palette:**
```css
/* Primary Green */
--green-50: #f0fdf4;
--green-100: #dcfce7;
--green-200: #bbf7d0;
--green-300: #86efac;
--green-400: #4ade80;
--green-500: #22c55e;  /* Main brand color */
--green-600: #16a34a;
--green-700: #15803d;
--green-800: #166534;
--green-900: #14532d;

/* Neutral */
--gray-50: #f9fafb;
--gray-100: #f3f4f6;
--gray-200: #e5e7eb;
--gray-300: #d1d5db;
--gray-400: #9ca3af;
--gray-500: #6b7280;
--gray-600: #4b5563;
--gray-700: #374151;
--gray-800: #1f2937;
--gray-900: #111827;

/* Dark backgrounds */
--navy-900: #0f172a;
--navy-800: #1e293b;
```

### Typography System

```typescript
interface TypographySystem {
  fontFamilies: {
    heading: string;  // "Inter", sans-serif
    body: string;     // "Inter", sans-serif
    mono: string;     // "JetBrains Mono", monospace
  };
  fontSizes: {
    xs: string;    // 12px
    sm: string;    // 14px
    base: string;  // 16px
    lg: string;    // 18px
    xl: string;    // 20px
    '2xl': string; // 24px
    '3xl': string; // 30px
    '4xl': string; // 36px
    '5xl': string; // 48px
    '6xl': string; // 64px
  };
  fontWeights: {
    normal: number;   // 400
    medium: number;   // 500
    semibold: number; // 600
    bold: number;     // 700
  };
  lineHeights: {
    tight: number;   // 1.25
    normal: number;  // 1.5
    relaxed: number; // 1.75
  };
}
```

### Animation Configuration

```typescript
interface AnimationConfig {
  durations: {
    fast: number;    // 150ms
    normal: number;  // 300ms
    slow: number;    // 500ms
  };
  easings: {
    easeIn: string;      // cubic-bezier(0.4, 0, 1, 1)
    easeOut: string;     // cubic-bezier(0, 0, 0.2, 1)
    easeInOut: string;   // cubic-bezier(0.4, 0, 0.2, 1)
  };
  variants: {
    fadeIn: MotionVariant;
    slideUp: MotionVariant;
    scaleIn: MotionVariant;
  };
}
```

**Framer Motion Variants:**
```typescript
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.5 }
  }
};

const slideUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
```

---

## Error Handling

### Form Validation

```typescript
interface FormValidation {
  email: (value: string) => boolean | string;
  required: (value: string) => boolean | string;
  minLength: (min: number) => (value: string) => boolean | string;
}

const validationRules = {
  email: (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) || "Please enter a valid email address";
  },
  required: (value: string) => {
    return value.trim().length > 0 || "This field is required";
  },
  minLength: (min: number) => (value: string) => {
    return value.length >= min || `Minimum ${min} characters required`;
  }
};
```

### Error States

```typescript
interface ErrorState {
  type: 'validation' | 'network' | 'server';
  message: string;
  field?: string;
}

// Error display component
interface ErrorMessageProps {
  error: ErrorState;
  onDismiss?: () => void;
}
```

**Error Messages:**
- Validation errors: Inline below form fields in red
- Network errors: Toast notification at top of screen
- Server errors: Modal with retry option

---

## Testing Strategy

### Component Testing

```typescript
// Example test for Hero component
describe('Hero Component', () => {
  test('renders headline and subheadline', () => {
    render(<Hero />);
    expect(screen.getByText(/Illuminate Your Supply Chain/i)).toBeInTheDocument();
  });
  
  test('CTA button triggers scroll to contact', () => {
    render(<Hero />);
    const ctaButton = screen.getByText(/Get Early Access/i);
    fireEvent.click(ctaButton);
    // Assert scroll behavior
  });
});
```

### Visual Regression Testing

- Use Chromatic or Percy for visual regression testing
- Test responsive breakpoints: 320px, 768px, 1024px, 1440px
- Test dark mode compatibility (future)

### Performance Testing

- Lighthouse score targets:
  - Performance: >90
  - Accessibility: >95
  - Best Practices: >90
  - SEO: >95
- Core Web Vitals:
  - LCP (Largest Contentful Paint): <2.5s
  - FID (First Input Delay): <100ms
  - CLS (Cumulative Layout Shift): <0.1

### Accessibility Testing

- WCAG 2.1 Level AA compliance
- Keyboard navigation for all interactive elements
- Screen reader testing with NVDA/JAWS
- Color contrast ratios: 4.5:1 for normal text, 3:1 for large text

---

## Deployment Architecture

### Build Configuration

```typescript
// vite.config.ts
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          animations: ['framer-motion'],
          forms: ['react-hook-form', 'zod']
        }
      }
    }
  },
  optimizeDeps: {
    include: ['react', 'react-dom']
  }
});
```

### Hosting Strategy

**Recommended: Vercel**
- Automatic deployments from Git
- Edge network for global performance
- Built-in analytics
- Zero-config setup

**Alternative: Netlify**
- Similar features to Vercel
- Form handling built-in
- Split testing capabilities

### CI/CD Pipeline

```yaml
# .github/workflows/deploy.yml
name: Deploy Website

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run test
      - uses: vercel/action@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

### Performance Optimization

**Image Optimization:**
- Use WebP format with JPEG fallback
- Lazy loading for below-fold images
- Responsive images with srcset
- Logo: SVG format for crisp rendering at any size

**Code Splitting:**
- Route-based code splitting
- Dynamic imports for heavy components
- Vendor chunk separation

**Caching Strategy:**
- Static assets: 1 year cache
- HTML: No cache (always fresh)
- API responses: 5 minutes cache

---

## SEO Strategy

### Meta Tags

```typescript
interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  twitterCard: string;
}

const seoConfig: SEOConfig = {
  title: "Lumara Labs | AI-Powered Supply Chain Intelligence",
  description: "Predict supplier failures 30-90 days in advance with Supplier IQ. AI-powered risk intelligence for mid-market manufacturers. Starting at $36K/year.",
  keywords: [
    "supplier risk management",
    "supply chain AI",
    "predictive analytics",
    "supplier intelligence",
    "manufacturing software",
    "procurement software"
  ],
  ogImage: "/og-image.png",
  twitterCard: "summary_large_image"
};
```

### Structured Data

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Supplier IQ",
  "applicationCategory": "BusinessApplication",
  "offers": {
    "@type": "Offer",
    "price": "36000",
    "priceCurrency": "USD"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.8",
    "ratingCount": "10"
  }
}
```

### Content Strategy

**Target Keywords:**
- Primary: "supplier risk management software"
- Secondary: "predict supplier failures", "supply chain AI", "mid-market procurement software"
- Long-tail: "how to predict supplier disruptions", "supplier risk management for manufacturers"

**Content Sections:**
- Blog (future): Case studies, industry insights, best practices
- Resources: Whitepapers, ROI calculator, supplier risk assessment tool
- Documentation: Product guides, API docs (post-launch)

---

## Responsive Design

### Breakpoints

```typescript
const breakpoints = {
  sm: '640px',   // Mobile landscape
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Large desktop
  '2xl': '1536px' // Extra large
};
```

### Mobile-First Approach

**Navigation:**
- Mobile: Hamburger menu with slide-in drawer
- Desktop: Horizontal navigation with smooth scroll

**Hero Section:**
- Mobile: Stack headline and CTA vertically, reduce font sizes
- Desktop: Full viewport with large typography

**Statistics:**
- Mobile: Stack vertically
- Tablet: 2 columns
- Desktop: 3 columns

**Product Showcase:**
- Mobile: Tabs collapse to accordion
- Desktop: Side-by-side tabs and content

---

## Accessibility Features

### Keyboard Navigation

- Tab order follows logical reading flow
- Skip to main content link
- Focus indicators visible on all interactive elements
- Escape key closes modals and menus

### Screen Reader Support

```typescript
// Example: Accessible button
<button
  aria-label="Request demo for Supplier IQ"
  aria-describedby="demo-description"
>
  Get Early Access
</button>
<span id="demo-description" className="sr-only">
  Opens contact form to request a personalized demo
</span>
```

### Color Contrast

- All text meets WCAG AA standards (4.5:1 for normal, 3:1 for large)
- Interactive elements have clear hover/focus states
- Error messages use icons in addition to color

---

## Analytics & Tracking

### Events to Track

```typescript
interface AnalyticsEvent {
  category: string;
  action: string;
  label?: string;
  value?: number;
}

const trackingEvents = {
  ctaClick: {
    category: 'Engagement',
    action: 'CTA Click',
    label: 'Hero CTA'
  },
  formSubmit: {
    category: 'Conversion',
    action: 'Form Submit',
    label: 'Contact Form'
  },
  sectionView: {
    category: 'Engagement',
    action: 'Section View',
    label: 'Problem Section'
  }
};
```

### Key Metrics

- Page views and unique visitors
- Time on page and bounce rate
- CTA click-through rates
- Form submission rate
- Scroll depth
- Traffic sources

---

## Future Enhancements

### Phase 2 Features (Post-Launch)

1. **Interactive Product Demo**
   - Embedded demo environment
   - Sample data exploration
   - Guided tour of features

2. **Customer Testimonials**
   - Video testimonials from early customers
   - Case study deep dives
   - ROI calculator with real data

3. **Blog & Resources**
   - Industry insights and thought leadership
   - Supply chain best practices
   - Product updates and roadmap

4. **Multi-language Support**
   - European market expansion
   - German, French, Spanish translations

5. **Dark Mode**
   - User preference detection
   - Toggle in navigation

---

This design provides a comprehensive, investor-ready website that showcases Lumara Labs' technical sophistication while maintaining approachability for mid-market manufacturers. The green theme conveys growth and innovation, while the clean, modern design builds trust and credibility.
