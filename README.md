# Portfolio Website

A modern, professional Software Engineer portfolio website built with Next.js, TypeScript, TailwindCSS, and Framer Motion.

## Features

- **Modern Design**: Clean, minimal, premium aesthetic with engineering personality
- **Smooth Animations**: Framer Motion for hover effects and scroll reveals
- **Smooth Scrolling**: Lenis for buttery-smooth scroll experience
- **Responsive**: Mobile-first design that works on all devices
- **Accessible**: Keyboard navigation, focus states, and ARIA labels
- **Performance**: Optimized with lazy loading and efficient animations

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **TailwindCSS**
- **Framer Motion**
- **Lenis** (Smooth scrolling)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
# or
yarn install
```

2. Run the development server:

```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── Profile.tsx         # About/Profile section
│   ├── Experience.tsx      # Experience timeline
│   ├── Skills.tsx          # Skills section
│   ├── Education.tsx       # Education section
│   ├── Contact.tsx         # Contact form and info
│   ├── Footer.tsx          # Footer
│   ├── BackToTop.tsx       # Back to top button
│   └── SmoothScrollProvider.tsx  # Lenis smooth scroll setup
└── ...
```

## Customization

### Update Contact Information

Edit the `contactInfo` array in `components/Contact.tsx`:

```typescript
const contactInfo = [
  { label: 'LinkedIn', value: 'linkedin.com/in/yourprofile', href: 'https://linkedin.com/in/yourprofile', icon: '💼' },
  { label: 'GitHub', value: 'github.com/yourusername', href: 'https://github.com/yourusername', icon: '🔗' },
]
```

### Update Colors

Modify the CSS variables in `app/globals.css`:

```css
:root {
  --background: #0a0a0a;
  --foreground: #f5f5f5;
  --primary: #3b82f6;
  --secondary: #8b5cf6;
  --accent: #06b6d4;
  --muted: #404040;
  --border: #262626;
}
```

### Update Resume Link

Replace the placeholder in `components/Hero.tsx`:

```typescript
<motion.a
  href="/resume.pdf"  // Update this path
  // ...
>
  Download Resume
</motion.a>
```

## License

This project is open source and available for personal use.
