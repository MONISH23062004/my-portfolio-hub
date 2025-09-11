# ---- Build stage ----
FROM node:18 AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the frontend code
COPY . .

# Build for production
RUN npm run build


# ---- Run stage ----
FROM nginx:1.25-alpine

# Copy built React files to Nginx HTML folder
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx config (optional, if you need SPA routing)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Run Nginx
CMD ["nginx", "-g", "daemon off;"]
