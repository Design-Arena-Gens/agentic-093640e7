# Brand Showcase Carousel

A visually engaging, fully accessible brand showcase component with smooth carousel navigation.

## Features

- ✨ Smooth hardware-accelerated transitions
- 🎨 Customizable CSS variables for easy theming
- ♿ Full keyboard navigation and ARIA attributes
- 📱 Fully responsive (mobile, tablet, desktop)
- 🖼️ Lazy loading for optimal performance
- ⏸️ Pause-on-hover functionality
- 👆 Touch/swipe support for mobile
- 🔍 Interactive hover effects with brand descriptions
- ⌨️ Complete keyboard accessibility

## Customization

Edit CSS variables in `app/globals.css`:

```css
:root {
  --brand-carousel-bg: #ffffff;
  --brand-carousel-arrow-color: #333333;
  --brand-carousel-arrow-bg: rgba(255, 255, 255, 0.95);
  --brand-carousel-arrow-hover-bg: #ffffff;
  --brand-carousel-hover-color: #007bff;
  --brand-carousel-border: #e5e7eb;
  --brand-carousel-description-bg: rgba(0, 0, 0, 0.9);
  --brand-carousel-description-text: #ffffff;
  --brand-carousel-shadow: rgba(0, 0, 0, 0.1);
}
```

## Usage

```tsx
import BrandCarousel from '@/components/BrandCarousel'

const brands = [
  {
    id: 1,
    name: 'Brand Name',
    logo: 'https://example.com/logo.png',
    description: 'Brand description',
    url: 'https://example.com'
  }
]

<BrandCarousel
  brands={brands}
  autoScroll={true}
  autoScrollInterval={3000}
  itemsPerView={{ mobile: 2, tablet: 3, desktop: 5 }}
/>
```
