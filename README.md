# Vijaya Diary Milk Parlour - Fresh Milk & Dairy Products Web App

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fvijayadiary520015%2Fvijaya-diary-web-app)

A simple and clean web application for fresh milk and dairy products from Vijaya Diary Milk Parlour, Singh Nagar, Vijayawada. Fully responsive and optimized for both desktop and mobile browsers with direct WhatsApp ordering.

## 🚀 Features

### Web Application (Next.js)
- **Product Catalog**: Browse fresh milk, cheese, yogurt, butter, and cream
- **Smart Cart**: Add/remove products with real-time total calculation
- **WhatsApp Ordering**: Direct order placement via WhatsApp
- **Responsive Design**: Optimized for desktop, tablet, and mobile browsers
- **Mobile-First Design**: Perfect experience on mobile browsers

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **Animations**: Framer Motion
- **State Management**: React Context + Reducers
- **File Storage**: Cloudinary

### DevOps & Deployment
- **Version Control**: Git
- **Package Manager**: npm
- **Build Tool**: Next.js built-in bundler
- **Deployment**: Vercel

## 📱 Screenshots

### Web Application
- Modern, responsive design
- Intuitive product browsing
- Simple WhatsApp ordering
- Mobile browser optimized

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Git

### Installation

#### 1. Clone the repository
```bash
git clone https://github.com/yourusername/vijaya-diary-web-app.git
cd vijaya-diary-web-app
```

#### 2. Install dependencies
```bash
npm install
```

#### 3. Configuration
Update the WhatsApp number in `src/lib/admin-config.ts`:
```typescript
export const ADMIN_CONFIG = {
  whatsapp: '918333941245', // Replace with your WhatsApp number
  businessName: 'Vijaya Diary Milk Parlour',
  businessLocation: 'Singh Nagar, Vijayawada'
}
```

# Run database migrations
npx prisma db push

# Seed the database (optional)
npx prisma db seed
```

### Running the Applications

#### Web Application
```bash
# Development mode
npm run dev
#### 4. Development
```bash
# Development server
npm run dev
```

#### 5. Production
```bash
# Production build
npm run build
npm start
```

## 📁 Project Structure

```
vijaya-diary-web-app/
├── src/                         # Web application source
│   ├── app/                     # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   ├── products/           # Products pages
│   │   └── cart/               # Cart page
│   ├── components/             # Reusable UI components
│   │   ├── Navigation.tsx      # Navigation component
│   │   ├── Hero.tsx            # Hero section
│   │   ├── ProductGrid.tsx     # Product showcase
│   │   └── Footer.tsx          # Footer component
│   └── lib/                    # Utilities and providers
│       ├── admin-config.ts     # Admin configuration
│       └── cart-provider.tsx   # Shopping cart context
├── public/                     # Static assets
│   └── images/                 # Product images
├── .github/                    # GitHub configuration
│   └── copilot-instructions.md # Copilot guidelines
├── package.json                # Dependencies
├── tailwind.config.js          # Tailwind CSS configuration
├── next.config.js              # Next.js configuration
└── README.md                   # Project documentation
```

## 🔧 Available Scripts

### Web Application
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Design System
### Web Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Design System

### Colors
- **Primary**: Vijaya Red (#DC2626)
- **Secondary**: Vijaya Green (#16A34A)
- **Accent**: Golden Yellow (#EAB308)
- **Background**: Cream (#FFFBEB)

### Typography
- **Font Family**: Inter
- **Responsive scaling**
- **Consistent font weights**

### Components
- Consistent spacing (4px grid system)
- Rounded corners (4px, 8px, 12px, 16px)
- Subtle shadows and elevation
- Smooth animations and transitions

## 🔐 Security

- **WhatsApp Integration**: Direct messaging without exposing sensitive data
- **Data Validation**: Input validation on client side
- **HTTPS**: SSL encryption for all communications

## 📈 Performance

- **Web**: Optimized bundle size, lazy loading, mobile browser optimized
- **Static Assets**: Optimized images and assets
- **Caching**: Browser caching for static resources

## 🧪 Testing

- **Manual Testing**: Testing key user flows
- **Cross-browser**: Testing on different browsers and devices
- **Performance**: Lighthouse testing

## 🚀 Deployment

### Web Application
1. **Vercel** (Recommended)
   - Connect GitHub repository
   - Deploy automatically on push

2. **Manual Deployment**
   - Build: `npm run build`
   - Deploy build folder to hosting provider

3. **Update WhatsApp Number**
   - Update `src/lib/admin-config.ts` with your WhatsApp number

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **WhatsApp**: +91 83339 41245
- **Business**: Vijaya Diary Milk Parlour, Singh Nagar, Vijayawada
- **Issue Tracker**: [GitHub Issues](https://github.com/yourusername/vijaya-diary-web-app/issues)

## 🙏 Acknowledgments

- Fresh dairy products from local farms
- Open source community
- Design inspiration from modern e-commerce platforms
- React and Next.js communities

---

**Made with ❤️ for Vijaya Diary Milk Parlour**

**Built with ❤️ for fresh dairy delivery**
