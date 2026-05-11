# GenAlpha EdTech Marketing Portal 🚀

A high-performance, modern marketing ecosystem built for **GenAlpha EdTech Solution Ltd**. This platform serves as a "Smart Switchboard"—connecting Nigerian schools with innovative digital tools, STEM/Robotics training, and automated management portals.

## 🌟 Key Features

- **Smart Lead Routing**: Automated contact and software delivery system using [Resend](https://resend.com).
- **Product Ecosystem**: Deep-dive showcases for SchMgtPortal, Hybrid CBT, and Attendance Tracking.
- **STEM & Robotics Hub**: Dedicated tracks for primary and secondary school tech partnerships.
- **Performance Optimized**: 100% WebP image standards and LCP-prioritized rendering.
- **SEO/AEO/GEO Ready**: Comprehensive JSON-LD structured data for search engines and generative AI agents.

## 🛠️ Tech Stack

- **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Email Delivery**: [Resend SDK](https://resend.com/docs/api-reference/introduction)
- **Image Optimization**: [Sharp](https://sharp.pixelplumbing.com/)

## 📁 Project Structure

- `src/app/(marketing)`: Main marketing pages (Home, About, Products, Contact).
- `src/app/api`: Serverless functions for contact forms and download routing.
- `src/components/marketing`: Reusable UI components (Navbar, Footer, Section blocks).
- `public/images`: Optimized WebP assets and brand logos.

## 🚀 Deployment

This project is optimized for a zero-config deployment on **Vercel**.

### Environment Variables
To enable the "Smart Switchboard" features, configure the following in your Vercel project settings:
```env
RESEND_API_KEY=your_resend_key_here
```

### Domain Verification
Ensure your domain (`genalphaedtech.com`) is verified in your Resend Dashboard to enable automated product delivery via email.

## 📝 License
Proprietary - © 2026 GenAlpha EdTech Solution Ltd. All rights reserved.
