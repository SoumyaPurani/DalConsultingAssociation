# Use the correct Node.js version (LTS 20)
FROM node:20

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and package-lock.json (if available)
COPY package*.json ./

# Install dependencies
RUN npm install

# Install Meilisearch plugin
RUN npm install strapi-plugin-meilisearch

# Copy the .env file first
COPY .env .

# Copy the rest of the application files
COPY . .

# Build the Strapi application
RUN npm run build

# Expose the default Strapi port
EXPOSE 1337

# Start Strapi in development mode
CMD ["npm", "run", "develop"]
