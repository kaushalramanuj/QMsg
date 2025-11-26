# QMsg Frontend - Quantum-Safe Messaging Interface

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.1-purple.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.11-38B2AC.svg)](https://tailwindcss.com/)

## 🌟 Overview

The QMsg frontend is a modern React application that provides a beautiful and intuitive interface for quantum-safe messaging. Built with TypeScript, Vite, and Tailwind CSS, it offers a seamless user experience for secure communication using post-quantum cryptography.

## ✨ Features

- **Modern UI/UX**: Clean, responsive design with dark/light theme support
- **Secure Messaging**: Encrypted message delivery with quantum-safe cryptography
- **User Authentication**: Secure login, registration, and password recovery
- **Profile Management**: User profiles with customizable avatars
- **Quantum-Safe Security**: Transparent integration with post-quantum cryptography
- **Mobile Responsive**: Optimized for all device sizes
- **Accessibility**: WCAG compliant with keyboard navigation support

## 🏗️ Technology Stack

- **React 18.3.1**: Modern React with hooks and concurrent features
- **TypeScript 5.5.3**: Type-safe development
- **Vite 5.4.1**: Fast build tool and development server
- **Tailwind CSS 3.4.11**: Utility-first CSS framework
- **shadcn/ui**: Beautiful, accessible UI components
- **React Router DOM**: Client-side routing
- **React Query**: Server state management
- **React Hook Form**: Form handling with validation
- **Zod**: Schema validation
- **Axios**: HTTP client for API communication

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- QMsg backend running (see backend README)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd QMsg/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your backend API URL
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to http://localhost:8081

### Using Docker

```bash
# Build and run with Docker Compose
docker-compose up frontend
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend directory:

```env
# Backend API URL
VITE_API_URL=http://localhost:8000

# Frontend URL (for redirects)
VITE_FRONTEND_URL=http://localhost:8081

# Feature flags
VITE_ENABLE_ANALYTICS=false
VITE_ENABLE_DEBUG_MODE=false
```

### API Configuration

The frontend communicates with the backend API through the `services/api.ts` file. Key endpoints include:

- **Authentication**: `/api/v1/auth/*`
- **Users**: `/api/v1/users/*`
- **Messages**: `/api/v1/messages/*`

## 📁 Project Structure

```
frontend/
├── public/                  # Static assets
│   ├── quantum_logo.png    # App logo
│   └── robots.txt          # SEO configuration
├── src/
│   ├── components/         # React components
│   │   ├── ui/            # shadcn/ui components
│   │   ├── ChatWindow.tsx # Messaging interface
│   │   ├── Login.tsx      # Authentication
│   │   └── ...            # Other components
│   ├── pages/             # Page components
│   │   ├── Dashboard.tsx  # Main dashboard
│   │   ├── Home.tsx       # Landing page
│   │   └── ...            # Other pages
│   ├── services/          # API services
│   │   └── api.ts         # API client
│   ├── context/           # React context
│   │   └── SessionContext.tsx # Session management
│   ├── hooks/             # Custom hooks
│   │   ├── use-mobile.tsx # Mobile detection
│   │   └── use-toast.ts   # Toast notifications
│   ├── lib/               # Utilities
│   │   └── utils.ts       # Helper functions
│   ├── App.tsx            # Main app component
│   └── main.tsx           # App entry point
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind configuration
├── vite.config.ts         # Vite configuration
└── tsconfig.json          # TypeScript configuration
```

## 🎨 UI Components

### Design System

The frontend uses a comprehensive design system built with:

- **shadcn/ui**: High-quality, accessible components
- **Tailwind CSS**: Utility-first styling
- **Lucide React**: Beautiful icons
- **Custom Components**: Specialized components for messaging

### Key Components

- **ChatWindow**: Secure messaging interface
- **Dashboard**: User dashboard with navigation
- **Login/Signup**: Authentication forms
- **Profile Management**: User profile editing
- **Message Composition**: Secure message creation

## 🔐 Security Features

### Client-Side Security

- **JWT Token Management**: Secure token storage and refresh
- **Input Validation**: Client-side validation with Zod
- **XSS Prevention**: Sanitized user inputs
- **CSRF Protection**: Token-based CSRF protection

### Quantum-Safe Integration

- **Transparent Encryption**: Users don't need to understand cryptography
- **Secure Key Management**: Automatic key generation and storage
- **Message Verification**: Visual indicators for message security

## 📱 Responsive Design

The application is fully responsive with:

- **Desktop Experience**: Full-featured desktop interface

## 🧪 Testing

### Running Tests

```bash
# Run unit tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage
```

### Testing Strategy

- **Unit Tests**: Component and utility testing
- **Integration Tests**: API integration testing
- **E2E Tests**: End-to-end user flows
- **Accessibility Tests**: WCAG compliance testing

## 🚀 Building for Production

### Development Build

```bash
npm run build:dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📊 Performance Optimization

### Build Optimizations

- **Code Splitting**: Automatic route-based code splitting
- **Tree Shaking**: Unused code elimination
- **Minification**: Compressed production builds
- **Image Optimization**: Optimized static assets

### Runtime Optimizations

- **React Query**: Efficient server state management
- **Memoization**: Component and calculation memoization
- **Lazy Loading**: On-demand component loading
- **Bundle Analysis**: Webpack bundle analyzer

## 🔧 Development

### Code Style

The project follows strict coding standards:

- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **TypeScript**: Strict type checking
- **Husky**: Git hooks for code quality

### Development Workflow

1. **Feature Development**
   ```bash
   git checkout -b feature/new-feature
   # Make changes
   npm run lint
   npm test
   git commit -m "Add new feature"
   ```

2. **Code Review**
   - All changes require code review
   - Tests must pass
   - Linting must pass
   - TypeScript must compile

## 🚀 Deployment

### Static Hosting

The frontend can be deployed to any static hosting service:

- **Vercel**: Zero-config deployment
- **Netlify**: Automatic deployments
- **GitHub Pages**: Free hosting
- **AWS S3**: Scalable hosting

### Docker Deployment

```bash
# Build production image
docker build -t qmsg-frontend .

# Run container
docker run -p 8081:8081 qmsg-frontend
```

## 📈 Analytics & Monitoring

### Performance Monitoring

- **Core Web Vitals**: Performance metrics
- **Error Tracking**: Error monitoring and reporting
- **User Analytics**: Usage analytics (optional)

### Debugging

```bash
# Enable debug mode
VITE_ENABLE_DEBUG_MODE=true npm run dev
```

## 🔍 Troubleshooting

### Common Issues

1. **Build Errors**
   - Clear node_modules and reinstall
   - Check TypeScript configuration
   - Verify dependency versions

2. **API Connection Issues**
   - Verify backend is running
   - Check CORS configuration
   - Validate API endpoints

3. **Performance Issues**
   - Check bundle size
   - Optimize images
   - Review component re-renders

### Debug Tools

- **React DevTools**: Component inspection
- **Redux DevTools**: State management debugging
- **Network Tab**: API request monitoring
- **Console Logs**: Debug information

## 📚 Additional Resources

- [React Documentation](https://reactjs.org/docs/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev/guide/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**QMsg Frontend** - Beautiful quantum-safe messaging interface ✨🔐
