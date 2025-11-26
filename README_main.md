# QMsg - Quantum-Safe Messaging Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green.svg)](https://fastapi.tiangolo.com/)

## 🌟 Overview

QMsg is a cutting-edge quantum-safe messaging platform that leverages post-quantum cryptography to ensure secure communication even against future quantum computer attacks. Built with modern web technologies and the Kyber KEM (Key Encapsulation Mechanism),QMsg provides end-to-end encryption that remains secure in the post-quantum era.

## 🔐 Key Features

- **Quantum-Safe Encryption**: Uses Kyber KEM for post-quantum cryptography
- **End-to-End Encryption**: Messages are encrypted with AES-256-GCM and Kyber-encapsulated keys
- **User Authentication**: Secure JWT-based authentication with password hashing
- **Secure Messaging**: Encrypted message delivery with quantum-safe cryptography
- **Profile Management**: User profiles with customizable avatars
- **Password Recovery**: Secure OTP-based password reset system
- **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- **Docker Support**: Easy deployment with Docker Compose

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │    Backend      │    │   Database      │
│   (React)       │◄──►│   (FastAPI)     │◄──►│   (PostgreSQL)  │
│   Port: 8081    │    │   Port: 8000    │    │   Port: 5432    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

### Using Docker (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd QMsg
   ```

2. **Start the application**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:8081
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### Local Development

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

5. **Run database migrations**
   ```bash
   alembic upgrade head
   ```

6. **Start the backend server**
   ```bash
   python run.py
   ```

#### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Database
DATABASE_URL=postgresql+asyncpg://postgres:password@localhost/qmsg

# Security
SECRET_KEY=your-secret-key-here

# Email (for password reset)
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_FROM=your-email@gmail.com
MAIL_PORT=587
MAIL_SERVER=smtp.gmail.com

# Frontend URL
FRONTEND_URL=http://localhost:8081
```

## 📁 Project Structure

```
QMsg/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/v1/         # API endpoints
│   │   ├── core/           # Core functionality
│   │   │   └── kyber/      # Kyber KEM implementation
│   │   ├── models/         # Database models
│   │   ├── schemas/        # Pydantic schemas
│   │   └── main.py         # FastAPI application
│   ├── alembic/            # Database migrations
│   ├── requirements.txt     # Python dependencies
│   └── Dockerfile          # Backend Docker image
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── context/        # React context
│   ├── package.json        # Node.js dependencies
│   └── Dockerfile          # Frontend Docker image
├── liboqs/                 # liboqs library (post-quantum crypto)
├── docker-compose.yml      # Docker Compose configuration
└── README.md              # This file
```

## 🔐 Security Features

### Quantum-Safe Cryptography

- **Kyber KEM**: Post-quantum key encapsulation mechanism
- **AES-256-GCM**: Symmetric encryption for message content
- **Hybrid Encryption**: Combines quantum-safe and classical cryptography

### Message Encryption Flow

1. **Key Generation**: Each user generates a Kyber keypair
2. **Key Encapsulation**: Sender encapsulates a shared secret using recipient's public key
3. **Message Encryption**: Message is encrypted with AES-256-GCM using the shared secret
4. **Secure Storage**: Encrypted messages are stored in the database
5. **Decryption**: Recipient decapsulates the shared secret and decrypts the message

### Authentication & Authorization

- **JWT Tokens**: Secure session management
- **Password Hashing**: bcrypt with salt
- **OTP Verification**: Time-based one-time passwords for password reset
- **Session Management**: Automatic token refresh and expiration

## 🧪 Testing

### Backend Tests

```bash
cd backend
pytest tests/
```

### Frontend Tests

```bash
cd frontend
npm test
```

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

### Key Endpoints

- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/forgot-password` - Password reset request
- `GET /api/v1/users/profile` - Get user profile
- `POST /api/v1/messages/send` - Send encrypted message
- `GET /api/v1/messages/inbox` - Get received messages
- `GET /api/v1/messages/sent` - Get sent messages

## 🚀 Deployment

### Production Deployment

1. **Set up production environment variables**
2. **Build and push Docker images**
3. **Deploy with Docker Compose or Kubernetes**

### Environment Variables for Production

```env
DATABASE_URL=postgresql+asyncpg://user:password@host:port/database
SECRET_KEY=your-production-secret-key
MAIL_USERNAME=your-production-email
MAIL_PASSWORD=your-production-app-password
FRONTEND_URL=https://your-domain.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [liboqs](https://github.com/open-quantum-safe/liboqs) - Post-quantum cryptography library
- [FastAPI](https://fastapi.tiangolo.com/) - Modern web framework
- [React](https://reactjs.org/) - Frontend library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautiful UI components

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team

---

**QMsg** - Secure messaging for the quantum era 🔐✨ 
