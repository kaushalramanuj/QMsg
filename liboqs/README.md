# liboqs - Post-Quantum Cryptography Library for QMsg

[![liboqs](https://img.shields.io/badge/liboqs-Post--Quantum-blue.svg)](https://github.com/open-quantum-safe/liboqs)
[![C](https://img.shields.io/badge/C-Standard-blue.svg)](https://en.wikipedia.org/wiki/C_(programming_language))
[![CMake](https://img.shields.io/badge/CMake-3.20+-green.svg)](https://cmake.org/)

## 🌟 Overview

This directory contains the liboqs C library, which is the core post-quantum cryptography library used by QMsg. liboqs provides implementations of quantum-resistant cryptographic algorithms, including the Kyber KEM (Key Encapsulation Mechanism) that powers QMsg's quantum-safe messaging.

## 🔐 What is liboqs?

liboqs is an open-source C library for quantum-resistant cryptographic key encapsulation mechanisms (KEMs) and digital signatures. It is part of the Open Quantum Safe (OQS) project, which aims to develop and prototype quantum-resistant cryptography.

### Key Features

- **Post-Quantum Algorithms**: Implements algorithms resistant to quantum computer attacks
- **NIST PQC Support**: Includes algorithms from the NIST Post-Quantum Cryptography standardization project
- **High Performance**: Optimized C implementations for speed and efficiency
- **Cross-Platform**: Supports Linux, macOS, Windows, and other platforms
- **Comprehensive Testing**: Extensive test suite and validation

## 🏗️ Architecture

### Core Components

```
liboqs/
├── src/
│   ├── kem/                # Key Encapsulation Mechanisms
│   │   ├── kyber/          # Kyber KEM implementation
│   │   ├── hqc/            # HQC KEM implementation
│   │   ├── bike/           # BIKE KEM implementation
│   │   └── kem.c           # KEM interface
│   ├── sig/                # Digital Signatures
│   │   ├── dilithium/      # Dilithium signature implementation
│   │   ├── falcon/         # Falcon signature implementation
│   │   └── sig.c           # Signature interface
│   ├── common/             # Common utilities
│   │   ├── aes/            # AES implementation
│   │   ├── sha2/           # SHA-2 implementation
│   │   ├── sha3/           # SHA-3 implementation
│   │   └── rand/           # Random number generation
│   └── Config.cmake.in     # CMake configuration
├── tests/                  # Test suite
├── docs/                   # Documentation
└── scripts/                # Build and development scripts
```

### Supported Algorithms

#### Key Encapsulation Mechanisms (KEMs)

- **Kyber**: Primary KEM used in QMsg
  - Kyber512: Level 1 security
  - Kyber768: Level 3 security
  - Kyber1024: Level 5 security
- **HQC**: Hamming Quasi-Cyclic KEM
- **BIKE**: Bit Flipping Key Encapsulation
- **Classic McEliece**: Code-based KEM

#### Digital Signatures

- **Dilithium**: Lattice-based signature scheme
- **Falcon**: Fast Fourier lattice-based signature
- **SPHINCS+**: Hash-based signature scheme
- **ML-DSA**: Module Lattice Digital Signature Algorithm

## 🚀 Building liboqs

### Prerequisites

- **CMake 3.20+**: Build system generator
- **C Compiler**: GCC, Clang, or MSVC
- **Git**: Version control
- **Python 3**: For some build scripts

### Building on Linux/macOS

```bash
# Clone the repository
git clone https://github.com/open-quantum-safe/liboqs.git
cd liboqs

# Create build directory
mkdir build && cd build

# Configure with CMake
cmake .. -DBUILD_SHARED_LIBS=ON

# Build the library
make -j$(nproc)

# Install (optional)
sudo make install
```

### Building on Windows

```bash
# Clone the repository
git clone https://github.com/open-quantum-safe/liboqs.git
cd liboqs

# Create build directory
mkdir build && cd build

# Configure with CMake
cmake .. -DBUILD_SHARED_LIBS=ON -DCMAKE_WINDOWS_EXPORT_ALL_SYMBOLS=TRUE

# Build the library
cmake --build . --config Release
```

### Build Options

```bash
# Enable specific algorithms
cmake .. -DOQS_ENABLE_KEM_KYBER=ON -DOQS_ENABLE_SIG_DILITHIUM=ON

# Enable all algorithms
cmake .. -DOQS_ENABLE_ALL=ON

# Build with optimizations
cmake .. -DCMAKE_BUILD_TYPE=Release

# Build with debug information
cmake .. -DCMAKE_BUILD_TYPE=Debug
```

## 🔧 Integration with QMsg

### Python Bindings

QMsg uses liboqs through the Python bindings in `backend/liboqs-python/`:

```python
# Example: Using Kyber KEM in QMsg
from liboqs import KeyEncapsulation

# Generate keypair for user
kem = KeyEncapsulation("Kyber512")
public_key = kem.generate_keypair()
secret_key = kem.export_secret_key()

# Encapsulate message key
ciphertext, shared_secret = kem.encap_secret(recipient_public_key)

# Decapsulate message key
recovered_secret = kem.decap_secret(ciphertext, recipient_secret_key)
```

### C API Usage

Direct C API usage (for advanced users):

```c
#include <oqs/oqs.h>

// Generate keypair
uint8_t public_key[OQS_KEM_kyber_512_length_public_key];
uint8_t secret_key[OQS_KEM_kyber_512_length_secret_key];
OQS_KEM_keypair(OQS_KEM_alg_kyber_512, public_key, secret_key);

// Encapsulate
uint8_t ciphertext[OQS_KEM_kyber_512_length_ciphertext];
uint8_t shared_secret[OQS_KEM_kyber_512_length_shared_secret];
OQS_KEM_encaps(OQS_KEM_alg_kyber_512, ciphertext, shared_secret, public_key);

// Decapsulate
uint8_t recovered_secret[OQS_KEM_kyber_512_length_shared_secret];
OQS_KEM_decaps(OQS_KEM_alg_kyber_512, recovered_secret, ciphertext, secret_key);
```

## 🧪 Testing

### Running Tests

```bash
# Navigate to liboqs directory
cd liboqs

# Build tests
mkdir build && cd build
cmake .. -DBUILD_SHARED_LIBS=ON
make

# Run all tests
ctest --verbose

# Run specific test
./test_kem
./test_sig
```

### Test Coverage

- **Unit Tests**: Individual algorithm testing
- **Integration Tests**: End-to-end functionality testing
- **Performance Tests**: Algorithm performance benchmarking
- **Memory Tests**: Memory leak detection
- **Security Tests**: Cryptographic validation

## 📊 Performance Benchmarks

### Kyber Performance (typical values)

| Algorithm | Key Generation | Encapsulation | Decapsulation | Public Key Size | Secret Key Size | Ciphertext Size |
|-----------|---------------|---------------|---------------|-----------------|-----------------|-----------------|
| Kyber512  | 0.5 ms        | 0.3 ms        | 0.2 ms        | 800 bytes       | 1632 bytes      | 768 bytes       |
| Kyber768  | 0.8 ms        | 0.5 ms        | 0.3 ms        | 1184 bytes      | 2400 bytes      | 1088 bytes      |
| Kyber1024 | 1.2 ms        | 0.8 ms        | 0.5 ms        | 1568 bytes      | 3168 bytes      | 1568 bytes      |

### Memory Usage

- **Runtime Memory**: ~1-2 MB for typical usage
- **Stack Usage**: Minimal stack usage for most operations
- **Heap Usage**: Efficient memory allocation and deallocation

## 🔐 Security Considerations

### Quantum Resistance

- **Post-Quantum Security**: Algorithms designed to resist quantum computer attacks
- **NIST Standards**: Many algorithms are NIST PQC finalists or candidates
- **Hybrid Approach**: Can be combined with classical cryptography

### Implementation Security

- **Constant-Time Operations**: Prevents timing attacks
- **Memory Safety**: Proper memory management and zeroing
- **Input Validation**: Comprehensive input validation
- **Side-Channel Resistance**: Protected against various side-channel attacks

## 🚀 Development

### Contributing to liboqs

1. **Fork the Repository**
   ```bash
   git clone https://github.com/open-quantum-safe/liboqs.git
   ```

2. **Create Feature Branch**
   ```bash
   git checkout -b feature/new-algorithm
   ```

3. **Make Changes**
   - Add new algorithm implementation
   - Update tests
   - Update documentation

4. **Test Changes**
   ```bash
   make test
   ctest --verbose
   ```

5. **Submit Pull Request**
   - Create pull request with detailed description
   - Include test results
   - Update documentation

### Code Style

- **C99 Standard**: Use C99 features where appropriate
- **Consistent Formatting**: Follow project formatting guidelines
- **Documentation**: Comprehensive inline documentation
- **Error Handling**: Proper error handling and reporting

## 📚 API Reference

### KEM Functions

```c
// Key generation
OQS_API OQS_STATUS OQS_KEM_keypair(OQS_KEM *kem,
                                   uint8_t *public_key,
                                   uint8_t *secret_key);

// Encapsulation
OQS_API OQS_STATUS OQS_KEM_encaps(OQS_KEM *kem,
                                  uint8_t *ciphertext,
                                  uint8_t *shared_secret,
                                  const uint8_t *public_key);

// Decapsulation
OQS_API OQS_STATUS OQS_KEM_decaps(OQS_KEM *kem,
                                  uint8_t *shared_secret,
                                  const uint8_t *ciphertext,
                                  const uint8_t *secret_key);
```

### Signature Functions

```c
// Key generation
OQS_API OQS_STATUS OQS_SIG_keypair(OQS_SIG *sig,
                                   uint8_t *public_key,
                                   uint8_t *secret_key);

// Signing
OQS_API OQS_STATUS OQS_SIG_sign(OQS_SIG *sig,
                                uint8_t *signature,
                                size_t *signature_len,
                                const uint8_t *message,
                                size_t message_len,
                                const uint8_t *secret_key);

// Verification
OQS_API OQS_STATUS OQS_SIG_verify(OQS_SIG *sig,
                                  const uint8_t *message,
                                  size_t message_len,
                                  const uint8_t *signature,
                                  size_t signature_len,
                                  const uint8_t *public_key);
```

## 🔍 Troubleshooting

### Common Build Issues

1. **CMake Not Found**
   ```bash
   # Install CMake
   sudo apt-get install cmake  # Ubuntu/Debian
   brew install cmake          # macOS
   ```

2. **Compiler Not Found**
   ```bash
   # Install GCC
   sudo apt-get install build-essential  # Ubuntu/Debian
   xcode-select --install                # macOS
   ```

3. **Library Not Found**
   ```bash
   # Set library path
   export LD_LIBRARY_PATH=$LD_LIBRARY_PATH:/usr/local/lib
   ```

### Performance Issues

1. **Slow Build**
   - Use parallel builds: `make -j$(nproc)`
   - Enable optimizations: `-DCMAKE_BUILD_TYPE=Release`

2. **Memory Issues**
   - Check for memory leaks with valgrind
   - Monitor memory usage during operations

## 📚 Additional Resources

- [liboqs Documentation](https://github.com/open-quantum-safe/liboqs)
- [NIST PQC Project](https://csrc.nist.gov/projects/post-quantum-cryptography)
- [Open Quantum Safe Project](https://openquantumsafe.org/)
- [Post-Quantum Cryptography](https://en.wikipedia.org/wiki/Post-quantum_cryptography)

## 🤝 Contributing

1. Fork the liboqs repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

liboqs is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **NIST**: For the Post-Quantum Cryptography standardization project
- **Open Quantum Safe Team**: For developing and maintaining liboqs
- **Algorithm Authors**: For developing the quantum-resistant algorithms
- **Contributors**: For their contributions to the project

---

**liboqs for QMsg** - Quantum-safe cryptography foundation 🔐✨
