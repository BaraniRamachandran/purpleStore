# ------------ Build stage ------------
FROM node:20 AS build

WORKDIR /app

# Copy only package metadata first (better caching)
COPY package*.json ./

# Install dependencies (honors overrides + optionalDependencies)
RUN npm install && npm cache clean --force

# Copy the rest of the source
COPY . .

# Build the Vite project
RUN npm run build

# ------------ Serve stage ------------
FROM node:20-alpine AS serve

WORKDIR /app

# Copy built assets from build stage
COPY --from=build /app/dist ./dist
COPY --from=build /app/package*.json ./

# Install only production deps for serving (no devDeps)
RUN npm install --omit=dev --omit=optional && npm cache clean --force

# Use `serve` to host the static files
RUN npm install -g serve

EXPOSE 3000

CMD ["serve", "dist", "-l", "3000"]
