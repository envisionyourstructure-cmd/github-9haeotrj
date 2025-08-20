# On Notice - Australian Parliament Directory

A transparency platform providing comprehensive information about Australian Parliament members and judges.

## 🎨 Brand Identity

### Official Logo
Our logo is an abstract eye design representing transparency, oversight, and accountability. The eye symbolizes keeping Australian Parliament members and judges "on notice" through public awareness.

**Logo Usage:**
- Available in multiple sizes (small, medium, large)
- Customizable colors for different backgrounds
- SVG format for crisp display at any size
- Located in `src/components/OfficialLogo.tsx`

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation
```bash
# Clone the repository
git clone [your-repo-url]
cd on-notice-web

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start development server
npm run dev
```

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
VITE_ADMIN_EMAIL=admin@onnotice.app
```

## 🏗️ Build & Deploy

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in Netlify dashboard

### Environment Variables for Netlify
In your Netlify dashboard, add these environment variables:
- `VITE_GOOGLE_MAPS_API_KEY`: Your Google Maps API key
- `VITE_ADMIN_EMAIL`: Contact email for the app

## 📱 Features

- **Parliament Directory**: Complete list of House of Representatives and Senate members
- **Judge Directory**: Australian judges from High Court, Federal Court, and State Supreme Courts
- **GPS Integration**: Location-based features using Google Maps
- **Progressive Web App**: Installable on mobile devices
- **Dark Mode**: User-selectable theme
- **Information Tips**: Community-driven transparency platform

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Routing**: React Router
- **Maps**: Google Maps JavaScript API
- **Styling**: Inline styles with theme system
- **PWA**: Service Worker + Web App Manifest

## 📂 Project Structure

```
src/
├── components/          # Reusable UI components
├── screens/            # Main application screens
├── data/               # Static data (members, judges)
├── types/              # TypeScript type definitions
├── constants/          # App constants and configurations
├── contexts/           # React contexts (theme, etc.)
├── utils/              # Utility functions
└── config/             # Environment configuration
```

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

### Code Style
- TypeScript for type safety
- Functional components with hooks
- Inline styles for component styling
- ESLint for code quality

## 🚀 Deployment

### Netlify (Recommended)
1. Push your code to GitHub
2. Connect repository to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add environment variables
5. Deploy!

### Manual Deployment
1. Run `npm run build`
2. Upload `dist/` folder to your web server
3. Configure server to serve `index.html` for all routes

## 📄 License

This project is for educational and transparency purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or support, contact: admin@onnotice.app