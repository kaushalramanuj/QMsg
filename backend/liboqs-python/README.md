# liboqs-python for QMsg

[![liboqs](https://img.shields.io/badge/liboqs-Post--Quantum-blue.svg)](https://github.com/open-quantum-safe/liboqs)
[![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)](https://www.python.org/downloads/)

## 🌟 Overview

This directory contains the liboqs-python library, which provides Python bindings for the liboqs post-quantum cryptography library. In the QMsg project, this library is used to implement Kyber KEM (Key Encapsulation Mechanism) for quantum-safe messaging.

## 🔐 What is liboqs?

liboqs is an open-source C library for quantum-resistant cryptographic key encapsulation mechanisms (KEMs) and digital signatures. The liboqs-python package provides Python bindings to this library, enabling quantum-safe cryptography in Python applications.

## 🚀 Key Features

- **Post-Quantum Cryptography**: Implements algorithms resistant to quantum computer attacks
- **Kyber KEM**: Primary key encapsulation mechanism used in QMsg
- **Multiple Algorithms**: Support for various post-quantum algorithms
- **Python Integration**: Native Python bindings for easy integration
- **Performance Optimized**: C-based implementation for high performance

## 📦 Installation

### From Source (Recommended for QMsg)

The liboqs-python library is included as a local dependency in the QMsg project:

```bash
# Navigate to the backend directory
cd backend

# Install the local liboqs-python package
pip install -e ./liboqs-python
```

### From PyPI (Alternative)

```bash
pip install liboqs-python
```

## 🔧 Usage in QMsg

### Kyber KEM Implementation

The QMsg backend uses liboqs-python to implement Kyber KEM for secure key exchange:

```python
from liboqs import KeyEncapsulation

# Generate a keypair
kem = KeyEncapsulation("Kyber512")
public_key = kem.generate_keypair()
secret_key = kem.export_secret_key()

# Encapsulate a shared secret
ciphertext, shared_secret = kem.encap_secret(public_key)

# Decapsulate the shared secret
recovered_secret = kem.decap_secret(ciphertext, secret_key)
```

### Supported Algorithms

QMsg primarily uses:
- **Kyber512**: Primary KEM algorithm
- **Kyber768**: Higher security variant (optional)
- **Kyber1024**: Maximum security variant (optional)

## 🏗️ Project Structure

```
liboqs-python/
├── liboqs/                  # Core liboqs library
│   ├── oqs.py              # Main Python bindings
│   ├── kem.py              # Key encapsulation mechanisms
│   └── sig.py              # Digital signatures
├── examples/                # Usage examples
│   ├── kem.py              # KEM examples
│   └── rand.py             # Random number generation
├── tests/                   # Test suite
│   ├── test_kem.py         # KEM tests
│   └── test_sig.py         # Signature tests
├── setup.py                # Package configuration
├── requirements.txt         # Python dependencies
└── README.md              # This file
```

## 🔐 Security Considerations

### Quantum Resistance

- **Post-Quantum Security**: Algorithms designed to resist quantum computer attacks
- **NIST Standards**: Kyber is a NIST PQC finalist
- **Hybrid Approach**: Combines quantum-safe and classical cryptography

### Implementation Security

- **Constant-Time Operations**: Prevents timing attacks
- **Memory Safety**: C implementation with proper memory management
- **Input Validation**: Comprehensive input validation and sanitization

## 🧪 Testing

### Running Tests

```bash
# Navigate to liboqs-python directory
cd backend/liboqs-python

# Run all tests
python -m pytest tests/

# Run specific test
python -m pytest tests/test_kem.py
```

### Test Coverage

- **KEM Tests**: Key encapsulation mechanism functionality
- **Signature Tests**: Digital signature algorithms
- **Performance Tests**: Algorithm performance benchmarks
- **Integration Tests**: QMsg integration testing

## 📊 Performance

### Benchmark Results

Typical performance metrics for Kyber algorithms:

| Algorithm | Key Generation (ms) | Encapsulation (ms) | Decapsulation (ms) |
|-----------|-------------------|-------------------|-------------------|
| Kyber512  | 0.5              | 0.3               | 0.2               |
| Kyber768  | 0.8              | 0.5               | 0.3               |
| Kyber1024 | 1.2              | 0.8               | 0.5               |

### Optimization

- **C Implementation**: High-performance C code
- **Memory Management**: Efficient memory allocation
- **Algorithm Optimization**: Optimized mathematical operations

## 🔧 Development

### Building from Source

```bash
# Clone liboqs repository
git clone https://github.com/open-quantum-safe/liboqs.git

# Build C library
cd liboqs
mkdir build && cd build
cmake ..
make

# Build Python bindings
cd ../../liboqs-python
python setup.py build_ext --inplace
```

## 📚 API Reference

### KeyEncapsulation Class

```python
class KeyEncapsulation:
    def __init__(self, alg_name: str)
    def generate_keypair(self) -> bytes
    def encap_secret(self, public_key: bytes) -> Tuple[bytes, bytes]
    def decap_secret(self, ciphertext: bytes, secret_key: bytes) -> bytes
    def export_secret_key(self) -> bytes
    def export_public_key(self) -> bytes
```

### Supported Algorithms

```python
# KEM Algorithms
KEM_ALGS = [
    "Kyber512", "Kyber768", "Kyber1024",
    "HQC128", "HQC192", "HQC256",
    "BIKE1-L1", "BIKE1-L3", "BIKE1-L5",
    # ... more algorithms
]
```

## 🚀 Integration with QMsg

### Backend Integration

The QMsg backend integrates liboqs-python through the `security.py` module:

```python
from app.core.security import (
    generate_keypair,
    encapsulate_key,
    decapsulate_key
)

# Generate user keypair
public_key, private_key = generate_keypair("Kyber512")

# Encapsulate message key
ciphertext, shared_secret = encapsulate_key(recipient_public_key, "Kyber512")

# Decapsulate message key
recovered_secret = decapsulate_key(ciphertext, recipient_private_key, "Kyber512")
```

### Error Handling

```python
try:
    kem = KeyEncapsulation("Kyber512")
    # ... operations
except Exception as e:
    logger.error(f"Kyber KEM error: {e}")
    # Handle error appropriately
```

## 🔍 Troubleshooting

### Common Issues

1. **Build Errors**
   - Ensure C compiler is installed
   - Check liboqs C library is built
   - Verify Python development headers

2. **Import Errors**
   - Check liboqs-python is installed
   - Verify Python path includes liboqs
   - Check for version conflicts

3. **Performance Issues**
   - Use optimized builds
   - Check system resources
   - Profile algorithm usage

### Debug Mode

```bash
# Enable debug logging
export LIBOQS_DEBUG=1
python your_script.py
```

## 📚 Additional Resources

- [liboqs Documentation](https://github.com/open-quantum-safe/liboqs)
- [NIST PQC Project](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Kyber Algorithm](https://pq-crystals.org/kyber/)
- [Post-Quantum Cryptography](https://en.wikipedia.org/wiki/Post-quantum_cryptography)

## 🤝 Contributing

1. Fork the liboqs repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

liboqs is licensed under the MIT License. See the [liboqs repository](https://github.com/open-quantum-safe/liboqs) for details.

---

**liboqs-python for QMsg** - Quantum-safe cryptography for secure messaging 🔐✨
