# Arcco Private Jets - Luxury Aviation Website

A modern, responsive website for premium private jet services built with Next.js, TypeScript, and Tailwind CSS.

## 🛩️ Features

- **Modern Luxury Design** - Professional design with navy blue and white color scheme
- **Responsive Layout** - Optimized for all devices with Tailwind CSS
- **Service Portfolio** - Four specialized service pages:
  - Concierge Services
  - Jet Card Programs
  - 24/7 Support
  - Cargo Services
- **About Page** - Company information, safety standards, and careers
- **Contact Forms** - Discord webhook integration for instant lead notifications
- **Performance Optimized** - Built for speed with Next.js and optimized images

## 🚀 Tech Stack

- **Framework:** Next.js 15.3.2 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui + Radix UI
- **Icons:** Lucide React
- **Package Manager:** Bun
- **Deployment:** Optimized for Vercel

## 🛠️ Quick Start

1. **Clone the repository:**
```bash
git clone https://github.com/laayum1/arcco-private-jets.git
cd arcco-private-jets
```

2. **Install dependencies:**
```bash
bun install
```

3. **Run development server:**
```bash
bun run dev
```

4. **Open in browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build & Deploy

### Build for Production
```bash
bun run build
bun run start
```

### Deploy to Vercel

#### Option 1: One-Click Deploy
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/laayum1/arcco-private-jets)

#### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

#### Option 3: GitHub Integration
1. Import this repository in your [Vercel Dashboard](https://vercel.com/dashboard)
2. Vercel will automatically detect the Next.js framework
3. Configure build settings (already optimized in `vercel.json`)
4. Deploy!

## ⚙️ Configuration

### Discord Webhook Setup
The contact forms use Discord webhooks for instant lead notifications. To set up:

1. Create a Discord server and channel for leads
2. Generate a webhook URL in your Discord channel settings
3. Replace the webhook URL in the contact form components
4. Test the integration

### Environment Variables
No environment variables are required for basic functionality. All configurations are included in the codebase.

### Vercel Configuration
The project includes optimized `vercel.json` and `next.config.js` files with:
- Performance optimizations
- Security headers
- Image optimization
- Caching strategies

## 📁 Project Structure

```
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── page.tsx        # Homepage
│   │   ├── about/          # About page
│   │   └── services/       # Service pages
│   ├── components/         # Reusable components
│   │   └── ui/            # shadcn/ui components
│   └── lib/               # Utilities
├── public/                # Static assets
├── vercel.json           # Vercel configuration
└── next.config.js        # Next.js configuration
```

## 🎨 Customization

### Design System
- **Primary Color:** Slate-800 (Navy Blue)
- **Secondary Color:** White
- **Accent Colors:** Green for success states
- **Typography:** Optimized font stack with Geist
- **Components:** Built with shadcn/ui for consistency

### Adding New Services
1. Create a new page in `src/app/services/[service-name]/page.tsx`
2. Follow the existing pattern with form integration
3. Update navigation in the main services page
4. Add the service to the footer navigation

## 📧 Contact Integration

The website includes contact forms on:
- Homepage (general inquiries)
- Service pages (specialized requests)
- About page (career inquiries)

All forms integrate with Discord webhooks for real-time notifications.

## 🔧 Development

### Available Scripts
- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run lint` - Run ESLint and TypeScript checks
- `bun run format` - Format code with Biome

### Code Quality
- **TypeScript** for type safety
- **ESLint** for code linting
- **Biome** for code formatting
- **Tailwind CSS** for consistent styling

## 📄 License

This project is proprietary software for Arcco Private Jets.

## 🚁 Live Demo

Visit the live website: [Arcco Private Jets](https://vercel-deployment-url.vercel.app)

---

Built with ❤️ for luxury aviation experiences
