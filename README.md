# 📄 VibePortfolio

A modern, production-ready portfolio template built with Next.js 15, TypeScript, and Tailwind CSS. Perfect for developers, designers, and creators who want a professional online presence.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/vibeportfolio)
[![Run on Replit](https://replit.com/badge/github/your-username/vibeportfolio)](https://replit.com/new/github/your-username/vibeportfolio)

## ✨ Features

- **🚀 Next.js 15** - Latest App Router with React 19
- **💎 TypeScript** - Full type safety and better developer experience
- **🎨 Tailwind CSS v4** - Modern utility-first CSS framework
- **🌙 Dark Mode** - Built-in theme switching with next-themes
- **📱 Responsive Design** - Mobile-first approach with beautiful layouts
- **⚡ Performance** - Optimized images, fonts, and code splitting
- **♿ Accessibility** - WCAG compliant with proper ARIA labels
- **📝 MDX Blog** - Built-in blog system with syntax highlighting
- **🎯 SEO Optimized** - Meta tags, Open Graph, and JSON-LD structured data
- **📧 Contact Form** - Working contact form with validation
- **🎭 Animations** - Smooth animations with Framer Motion
- **🔧 Easy Customization** - Simple branding.json configuration
- **📊 Analytics Ready** - Google Analytics and Vercel Analytics support
- **🚢 Deploy Anywhere** - Vercel, Netlify, or any Node.js hosting

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/vibeportfolio.git
cd vibeportfolio
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Your Portfolio

Edit `branding.json` to customize your portfolio:

```json
{
  "site": {
    "name": "Your Name",
    "title": "Your Name - Developer Portfolio"
  },
  "author": {
    "name": "Your Name",
    "title": "Full-Stack Developer",
    "bio": "Your bio here...",
    "email": "your@email.com"
  }
}
```

### 4. Add Your Content

- **Projects**: Edit `content/projects.json`
- **Blog Posts**: Edit `content/blog.json`
- **Images**: Add your images to `public/images/`

### 5. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

## 📁 Project Structure

```
vibeportfolio/
├── app/                    # Next.js App Router
│   ├── (site)/            # Main site routes
│   │   ├── about/         # About page
│   │   ├── blog/          # Blog listing
│   │   ├── contact/       # Contact page
│   │   ├── projects/      # Projects listing
│   │   └── page.tsx       # Home page
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   ├── cards/             # ProjectCard, BlogCard
│   ├── layout/            # Navbar, Footer, SEOHead
│   └── ui/                # shadcn/ui components
├── content/               # Content files
│   ├── blog.json          # Blog posts data
│   └── projects.json      # Projects data
├── lib/                   # Utilities and API client
├── public/                # Static assets
├── styles/                # Global styles
├── branding.json          # Site configuration
└── package.json
```

## 🎨 Customization

### Branding

The entire portfolio can be customized through `branding.json`:

- **Colors**: Primary, secondary, and accent colors
- **Typography**: Font families for headings, body, and code
- **Content**: All text content and navigation
- **Social Links**: GitHub, Twitter, LinkedIn, etc.
- **Features**: Enable/disable sections like blog, projects, etc.

### Styling

Built with Tailwind CSS v4 and shadcn/ui components:

- Modify `tailwind.config.ts` for custom design tokens
- Update `styles/globals.css` for global styles
- Use `components/ui/` for consistent UI components

### Content Management

**Local Content (Default)**
- Edit JSON files in `content/` directory
- Perfect for static portfolios

**CMS Integration (Future)**
The data layer is abstracted in `lib/api-client.ts` for easy CMS integration:
- Sanity
- Contentful
- Strapi
- Custom APIs

## 🚢 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with one click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/vibeportfolio)

### Replit

1. Import from GitHub
2. Run automatically

[![Run on Replit](https://replit.com/badge/github/your-username/vibeportfolio)](https://replit.com/new/github/your-username/vibeportfolio)

### Other Platforms

The portfolio works on any platform that supports Node.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📧 Contact Form Setup

The contact form requires email service configuration. Add your preferred service to `.env.local`:

### SendGrid (Recommended)

```bash
SENDGRID_API_KEY=your_sendgrid_api_key
CONTACT_EMAIL=your@email.com
FROM_EMAIL=noreply@yourdomain.com
```

### Other Services

- **Resend**: `RESEND_API_KEY=your_key`
- **Mailgun**: `MAILGUN_API_KEY=your_key`
- **AWS SES**: Configure AWS credentials

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui
```

## 📈 Performance

- **100/100** Lighthouse Performance Score
- **Server-Side Rendering** for fast initial loads
- **Image Optimization** with Next.js Image component
- **Font Optimization** with next/font
- **Bundle Analysis** with @next/bundle-analyzer

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org) - The React framework
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com) - Beautiful UI components
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide Icons](https://lucide.dev) - Beautiful icon set

## 📞 Support

If you have any questions or need help, feel free to:

- Open an issue on GitHub
- Contact me at [your@email.com](mailto:your@email.com)
- Follow me on [Twitter](https://twitter.com/yourusername)

---

Made with ❤️ by [Your Name](https://yourwebsite.com)
