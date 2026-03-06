# Petoty Landing Page

A modern Next.js landing page with centralized color management built with TypeScript and Tailwind CSS.

## Features

- ✨ Modern, responsive design
- 🎨 Centralized color configuration (easy to customize)
- 🚀 Built with Next.js 14 and App Router
- 💫 Smooth animations with Framer Motion
- 📱 Mobile-friendly
- ⚡ Fast performance

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Color Customization

All colors are centralized in `app/page.tsx` at the top of the file in the `COLORS` object:

```typescript
const COLORS = {
  background: '#FFFFFF',
  foreground: '#1A1A1A',
  navbarDark: '#F5E6D3',
  navbarLight: '#F9F5F0',
  navbarAccent: '#9B9B9B',
  heroLavender: '#E8D5F2',
  heroSwirl: '#D4C5E2',
  card: '#FFFFFF',
  border: '#E5E5E5',
  muted: '#F5F5F5',
  mutedForeground: '#808080',
};
```

Simply update any color hex value and the entire landing page will reflect the change immediately!

## Project Structure

```
.
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main landing page (Navbar + HeroSection + Colors)
│   └── globals.css      # Global styles
├── lib/
│   └── colors.ts        # Optional: Exported color constants
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Framer Motion** - Smooth animations
- **Lucide React** - Icon library

## Customization Tips

1. **Update Colors**: Modify the `COLORS` object in `app/page.tsx`
2. **Change Text**: Edit content directly in the Navbar and HeroSection components
3. **Add Navigation Links**: Update the `navLinks` array
4. **Modify Animations**: Adjust Framer Motion parameters in the motion components
5. **Replace Phone Mockup**: Add your `phone-mockup.png` to `public/` and update the image path

## Phone Mockup Asset

Currently showing a placeholder. To add your phone mockup:

1. Place your `phone-mockup.png` in the `public/` folder
2. Update the img tag in the HeroSection component to use it

## License

MIT
