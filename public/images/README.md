# Images Directory

Organize your images in the subdirectories below:

## Folder Structure

### `/hero`
Hero section background images, banners, and large promotional images.

**Example usage in code:**
```tsx
<img src="/images/hero/phone-mockup.png" alt="Phone mockup" />
```

### `/icons`
Icon images, logos, and small graphics.

**Example usage in code:**
```tsx
<img src="/images/icons/paw.png" alt="Paw icon" />
```

### `/mockups`
Phone mockups, device screenshots, and UI mockups.

**Example usage in code:**
```tsx
<img src="/images/mockups/phone-mockup.png" alt="Phone mockup" />
```

### `/logos`
Brand logos, company logos, and partner logos.

**Example usage in code:**
```tsx
<img src="/images/logos/petoty-logo.png" alt="Petoty logo" />
```

## How to Add Images

1. **Drag and drop** your image files into the appropriate subfolder via your file explorer
2. **Or use VS Code**: Right-click on a folder → Open in File Explorer → Paste your images
3. **Update your code**: Reference images using the paths shown above

## Supported Formats

- `.png` (recommended for transparent backgrounds)
- `.jpg` / `.jpeg` (photos and large images)
- `.gif` (animations)
- `.webp` (modern, smaller file sizes)
- `.svg` (vector graphics, scalable)

## Example

To use the phone mockup in your hero section:

```tsx
<img
  src="/images/mockups/phone-mockup.png"
  alt="Travel app showing My Trips screen with Bali destination"
  className="w-[280px] drop-shadow-2xl md:w-[320px] lg:w-[360px]"
/>
```

## Tips for Best Performance

- Use `.webp` format for smaller file sizes
- Optimize images before uploading (use tools like TinyPNG)
- Use appropriate image dimensions (don't use oversized images)
- Add descriptive alt text for accessibility
