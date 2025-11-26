# QMsg Backend - Quantum-Safe Messaging API

[![Python](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104.1-green.svg)](https://fastapi.tiangolo.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue.svg)](https://www.postgresql.org/)

## 🌟 Overview

The QMsg backend is a FastAPI-based REST API that provides quantum-safe messaging capabilities using post-quantum cryptography. It implements the Kyber KEM (Key Encapsulation Mechanism) for secure key exchange and AES-256-GCM for message encryption.

## 🔐 Security Architecture

### Quantum-Safe Cryptography Implementation

The backend uses a hybrid encryption approach combining:
- **Kyber KEM**: Post-quantum key encapsulation mechanism
- **AES-256-GCM**: Symmetric encryption for message content
- **bcrypt**: Password hashing with salt
- **JWT**: Secure session management

### Message Encryption Flow

```
1. User Registration
   ├── Generate Kyber keypair (public_key, private_key)
   ├── Encrypt private_key with user's password
   └── Store encrypted private_key and public_key

2. Message Sending
   ├── Generate random AES-256 key
   ├── Encrypt message with AES-256-GCM
   ├── Encapsulate AES key with recipient's Kyber public key
   └── Store encrypted message and encapsulated key

3. Message Receiving
   ├── Decapsulate AES key using recipient's private key
   ├── Decrypt message with AES-256-GCM
   └── Return plaintext message
```

## 🏗️ Project Structure

```
backend/
├── app/
│   ├── api/v1/endpoints/     # API route handlers
│   │   ├── auth.py          # Authentication endpoints
│   │   ├── users.py         # User management
│   │   └── messages.py      # Messaging endpoints
│   ├── core/                # Core functionality
│   │   ├── database.py      # Database configuration
│   │   ├── email.py         # Email service
│   │   ├── security.py      # Security utilities
│   │   └── kyber/           # Kyber KEM implementation
│   │       ├── kyber.py     # Kyber wrapper
│   │       └── kyber.c      # C implementation
│   ├── models/              # SQLAlchemy models
│   │   └── models.py        # User and Message models
│   ├── schemas/             # Pydantic schemas
│   │   └── schemas.py       # Request/Response models
│   ├── static/              # Static files (profile photos)
│   └── main.py              # FastAPI application
├── alembic/                 # Database migrations
├── tests/                   # Test files
├── requirements.txt          # Python dependencies
├── Dockerfile               # Docker configuration
├── run.py                   # Development server
└── init_db.py              # Database initialization
```

## 🚀 Quick Start

### Prerequisites

- Python 3.11+
- PostgreSQL 15+
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd QMsg/backend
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

5. **Set up database**
   ```bash
   # Start PostgreSQL (if using Docker)
   docker run -d --name postgres -e POSTGRES_PASSWORD=password -e POSTGRES_DB=qmsg -p 5432:5432 postgres:15
   
   # Run migrations
   alembic upgrade head
   ```

6. **Start the server**
   ```bash
   python run.py
   ```

### Using Docker

```bash
# Build and run with Docker Compose
docker-compose up backend
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
# Database Configuration
DATABASE_URL=postgresql+asyncpg://postgres:password@localhost/qmsg

# Security
SECRET_KEY=your-secret-key-here
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Email Configuration (for password reset)
MAIL_USERNAME=your-email@gmail.com
MAIL_PASSWORD=your-app-password
MAIL_FROM=your-email@gmail.com
MAIL_PORT=587
MAIL_SERVER=smtp.gmail.com

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:8081
```

### Database Configuration

The application uses PostgreSQL with the following models:

- **User**: Stores user information and Kyber keypairs
- **Message**: Stores encrypted messages and metadata

## 📚 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/auth/register` | Register new user |
| `POST` | `/api/v1/auth/login` | User login |
| `POST` | `/api/v1/auth/forgot-password` | Request password reset |
| `POST` | `/api/v1/auth/reset-password` | Reset password with OTP |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/v1/users/profile` | Get user profile |
| `PUT` | `/api/v1/users/profile` | Update user profile |
| `POST` | `/api/v1/users/upload-photo` | Upload profile photo |

### Messages

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/v1/messages/send` | Send encrypted message |
| `GET` | `/api/v1/messages/inbox` | Get received messages |
| `GET` | `/api/v1/messages/sent` | Get sent messages |
| `PUT` | `/api/v1/messages/{id}/read` | Mark message as read |
| `DELETE` | `/api/v1/messages/{id}` | Delete message |

## 🔐 Security Features

### Quantum-Safe Cryptography

The backend implements quantum-safe cryptography using:

1. **Kyber KEM**: Post-quantum key encapsulation mechanism
   - Key generation: `generate_keypair()`
   - Key encapsulation: `encapsulate_key()`
   - Key decapsulation: `decapsulate_key()`

2. **Hybrid Encryption**:
   - AES-256-GCM for message encryption
   - Kyber-encapsulated AES keys
   - Secure key storage and retrieval

### Authentication & Authorization

- **JWT Tokens**: Secure session management with configurable expiration
- **Password Hashing**: bcrypt with salt for secure password storage
- **OTP System**: Time-based one-time passwords for password reset
- **Session Management**: Automatic token refresh and expiration handling

### Data Protection

- **Encrypted Storage**: All sensitive data is encrypted at rest
- **Secure Communication**: HTTPS/TLS for all API communications
- **Input Validation**: Comprehensive request validation using Pydantic
- **SQL Injection Prevention**: Parameterized queries with SQLAlchemy

## 🧪 Testing

### Running Tests

```bash
# Run all tests
pytest

# Run with coverage
pytest --cov=app

# Run specific test file
pytest tests/test_messaging.py
```

### Test Structure

```
tests/
├── test_messaging.py        # Message encryption/decryption tests
├── test_auth.py            # Authentication tests
├── test_users.py           # User management tests
└── conftest.py             # Test configuration
```

## 📊 Database Migrations

### Creating Migrations

```bash
# Create new migration
alembic revision --autogenerate -m "Description of changes"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1
```

### Migration History

- `444fb2778100_initial_migration.py` - Initial database setup
- `39a24832d877_add_otp_fields.py` - OTP functionality
- `183a4bcaa5b2_add_sender_encrypted_symmetric_key_to_.py` - Enhanced message encryption

## 🔧 Development

### Code Style

The project follows PEP 8 guidelines and uses:
- **Black**: Code formatting
- **isort**: Import sorting
- **flake8**: Linting

### Pre-commit Hooks

```bash
# Install pre-commit hooks
pre-commit install

# Run all hooks
pre-commit run --all-files
```

## 🚀 Deployment

### Production Deployment

1. **Set up production environment**
   ```bash
   export DATABASE_URL="postgresql+asyncpg://user:password@host:port/database"
   export SECRET_KEY="your-production-secret-key"
   ```

2. **Run database migrations**
   ```bash
   alembic upgrade head
   ```

3. **Start the application**
   ```bash
   # Using uvicorn
   uvicorn app.main:app --host 0.0.0.0 --port 8000
   
   # Using gunicorn
   gunicorn app.main:app -w 4 -k uvicorn.workers.UvicornWorker
   ```

### Docker Deployment

```bash
# Build image
docker build -t qmsg-backend .

# Run container
docker run -p 8000:8000 qmsg-backend
```

## 📈 Monitoring & Logging

### Health Check

```bash
curl http://localhost:8000/api/v1/health
```

### Logging Configuration

The application uses structured logging with different levels:
- **INFO**: General application events
- **WARNING**: Non-critical issues
- **ERROR**: Application errors
- **DEBUG**: Detailed debugging information

## 🔍 Troubleshooting

### Common Issues

1. **Database Connection Errors**
   - Verify PostgreSQL is running
   - Check DATABASE_URL configuration
   - Ensure database exists

2. **Kyber KEM Errors**
   - Verify liboqs-python installation
   - Check C library dependencies
   - Ensure proper key generation

3. **Email Configuration**
   - Verify SMTP settings
   - Check app password for Gmail
   - Test email connectivity

### Debug Mode

```bash
# Enable debug logging
export LOG_LEVEL=DEBUG
python run.py
```

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)
- [liboqs Documentation](https://github.com/open-quantum-safe/liboqs)
- [Alembic Documentation](https://alembic.sqlalchemy.org/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

---

**QMsg Backend** - Quantum-safe messaging API 🔐✨ 