# Havit Kenya Shopify Theme

A custom Shopify theme designed for Havit Kenya, the official Kenyan supplier of Havit products. This theme replicates the look and feel of the main Havit website (prohavit.com) while being optimized for the Kenyan market.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Hero Slider**: Dynamic hero banner with multiple slides
- **Product Showcase**: Featured products and hot sale sections
- **Category Filtering**: Product filtering by categories (Audio, Gaming, Smart Life)
- **Shopping Cart**: AJAX-powered cart functionality
- **Mobile Menu**: Responsive mobile navigation
- **Sticky Header**: Smart header that hides/shows on scroll
- **Multi-currency**: Support for KES and USD
- **Newsletter**: Email subscription functionality
- **Social Media Integration**: Links to social media profiles
- **SEO Optimized**: Built-in meta tags and structured data

## Theme Structure

```
havit-kenya-theme/
├── assets/           # CSS, JS, and image files
├── config/           # Theme settings configuration
├── layout/           # Main theme layout file
├── locales/          # Translation files
├── sections/         # Reusable theme sections
├── snippets/         # Small reusable code pieces
└── templates/        # Page templates
```

## Installation

1. **Download the theme**: Download the entire `havit-kenya-theme` folder

2. **Compress the theme**: Create a ZIP file of the theme folder

3. **Upload to Shopify**:
   - Go to your Shopify Admin
   - Navigate to Online Store > Themes
   - Click "Upload theme"
   - Select your ZIP file
   - Wait for the upload to complete

4. **Customize the theme**:
   - Click "Customize" on the uploaded theme
   - Add your logo, update colors, and configure sections
   - Add your products and collections
   - Configure navigation menus

## Configuration

### Required Setup

1. **Logo**: Upload your logo in Theme Settings > Header
2. **Navigation Menu**: Create a menu called "main-menu" in your Shopify admin
3. **Footer Menus**: Create footer menus and link them in the footer section
4. **Collections**: Create collections for your products (e.g., "Audio", "Gaming", "Smart Life")
5. **Currency**: Configure multi-currency in your Shopify payments settings

### Theme Settings

- **Colors**: Primary color, text color, background color
- **Typography**: Heading and body fonts
- **Header**: Logo and navigation settings
- **Footer**: Contact information and social media links
- **Sections**: Configure hero banners, featured products, and other homepage sections

## Customization

### Adding Products
1. Add products in your Shopify admin
2. Assign them to appropriate collections
3. They will automatically appear in the featured products sections

### Modifying Styles
- Edit `assets/base.css` for global styles
- Edit `assets/theme.css` for component-specific styles
- Use CSS custom properties defined in the theme layout for consistent theming

### Adding New Sections
1. Create a new file in the `sections/` directory
2. Define your section schema and liquid markup
3. Add the section to your templates or use it in the theme customizer

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimization

- Lazy loading for images
- Optimized asset delivery
- Minimal JavaScript for faster load times
- Responsive images with appropriate sizing

## Support

For theme-related issues or customization requests, please contact the Havit Kenya technical team.

## License

This theme is proprietary to Havit Kenya and should only be used for the official Havit Kenya Shopify store.