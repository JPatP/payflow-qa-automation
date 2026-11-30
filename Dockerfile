# Use Microsoft's Playwright image with Node.js, Chromium dependencies, and Ubuntu Noble.
FROM mcr.microsoft.com/playwright:v1.65.1-noble

# Set /app as the working directory for dependency and test operations.
WORKDIR /app
# Copy only dependency manifests first so Docker can reuse this cached layer.
COPY package*.json ./
# Perform a clean, lockfile-based dependency installation for reproducible builds.
RUN npm ci
# Copy the remaining project files, including tests and Playwright configuration.
COPY . .

# Run the Chromium Playwright project when the container starts.
CMD ["npx", "playwright", "test", "--project=chromium"]