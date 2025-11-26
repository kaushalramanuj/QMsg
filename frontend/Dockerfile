# Frontend Dockerfile - Using Node 20 for better native dependency support
FROM node:20

WORKDIR /app

# Set environment for development
ENV NODE_ENV=development

# Copy package files first for better Docker layer caching
COPY package*.json ./

# Install dependencies and force install rollup native bindings
RUN npm cache clean --force && \
    npm install && \
    npm install --force @rollup/rollup-linux-x64-gnu

# Copy the entire frontend source code
COPY . .

# Debug: Show what we have
RUN echo "=== Package.json devDependencies ===" && \
    cat package.json | grep -A 10 "devDependencies" && \
    echo "=== Installed Vite version ===" && \
    npm list vite && \
    echo "=== Node modules .bin directory ===" && \
    ls -la node_modules/.bin/ | grep vite

# Expose the port
EXPOSE 8081

# Start the development server - let vite.config.ts handle host/port
CMD ["./node_modules/.bin/vite"]