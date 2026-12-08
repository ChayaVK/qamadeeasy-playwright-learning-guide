# The official Playwright image: Node.js and all three browsers, with everything they need.
# Its version MUST match @playwright/test in package.json.
FROM mcr.microsoft.com/playwright:v1.65.2-noble

WORKDIR /tests

# Install packages first, so Docker can reuse this layer when only tests change
COPY package.json package-lock.json ./
RUN npm ci

# Then copy the framework itself
COPY . .

# Run every project by default; pass other arguments with "docker run … npx playwright test …"
CMD ["npx", "playwright", "test"]
