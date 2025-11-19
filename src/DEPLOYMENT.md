# Digital Defense - Deployment Guide

This guide covers different deployment options for the Digital Defense cybersecurity awareness platform.

## 🚀 Deployment Options

### 1. **Vercel (Recommended)**

Vercel provides the easiest deployment for React applications with automatic builds and deployments.

#### Steps:
1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect the React/Vite setup
   - Click "Deploy"

3. **Environment Variables (if needed):**
   ```
   VITE_API_URL=your-api-url
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-key
   ```

### 2. **Netlify**

Another excellent option for static site hosting with great CI/CD.

#### Steps:
1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy via Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=dist
   ```

3. **Or drag and drop:**
   - Visit [netlify.com](https://netlify.com)
   - Drag the `dist` folder to the deploy area

### 3. **AWS S3 + CloudFront**

For enterprise deployments with AWS infrastructure.

#### Steps:
1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Create S3 Bucket:**
   ```bash
   aws s3 mb s3://digital-defense-bucket
   ```

3. **Upload files:**
   ```bash
   aws s3 sync dist/ s3://digital-defense-bucket --delete
   ```

4. **Configure CloudFront:**
   - Create CloudFront distribution
   - Point origin to S3 bucket
   - Configure custom error pages for SPA routing

### 4. **Docker Deployment**

For containerized deployments in Kubernetes or Docker environments.

#### Dockerfile:
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf:
```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    server {
        listen 80;
        server_name localhost;
        root /usr/share/nginx/html;
        index index.html;

        location / {
            try_files $uri $uri/ /index.html;
        }

        location /assets {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

#### Build and run:
```bash
docker build -t digital-defense .
docker run -p 80:80 digital-defense
```

### 5. **GitHub Pages**

For simple deployments directly from GitHub.

#### Steps:
1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json:**
   ```json
   {
     "homepage": "https://yourusername.github.io/digital-defense",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

## 🔧 Build Configuration

### Vite Build Options

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    outDir: 'dist',
    sourcemap: false, // Set to true for debugging
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['lucide-react', '@radix-ui/react-tabs']
        }
      }
    }
  }
})
```

### Environment Variables

Create appropriate `.env` files for different environments:

#### `.env.production`
```
VITE_APP_ENV=production
VITE_API_URL=https://api.digitaldefense.app
VITE_SUPABASE_URL=your-production-supabase-url
VITE_SUPABASE_ANON_KEY=your-production-supabase-key
```

#### `.env.staging`
```
VITE_APP_ENV=staging
VITE_API_URL=https://staging-api.digitaldefense.app
VITE_SUPABASE_URL=your-staging-supabase-url
VITE_SUPABASE_ANON_KEY=your-staging-supabase-key
```

## 🔐 Security Considerations

### 1. **Environment Variables**
- Never commit sensitive keys to version control
- Use different keys for different environments
- Rotate keys regularly

### 2. **HTTPS/SSL**
- Always deploy with HTTPS enabled
- Use security headers
- Implement Content Security Policy (CSP)

### 3. **CORS Configuration**
```javascript
// If using backend API
const corsOptions = {
  origin: [
    'https://digitaldefense.app',
    'https://www.digitaldefense.app'
  ],
  credentials: true
}
```

## 📊 Performance Optimization

### 1. **Bundle Analysis**
```bash
npm run build
npx vite-bundle-analyzer dist
```

### 2. **Code Splitting**
```typescript
// Lazy load components
const Dashboard = lazy(() => import('./components/Dashboard'));
const ThreatAlerts = lazy(() => import('./components/ThreatAlerts'));
```

### 3. **Caching Strategy**
```nginx
# Static assets caching
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

## 🔍 Monitoring and Analytics

### 1. **Error Tracking**
```typescript
// Add error boundary and tracking
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: import.meta.env.VITE_APP_ENV
});
```

### 2. **Performance Monitoring**
```typescript
// Web Vitals tracking
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

getCLS(console.log);
getFID(console.log);
getFCP(console.log);
getLCP(console.log);
getTTFB(console.log);
```

## 🚨 CI/CD Pipeline

### GitHub Actions Example:
```yaml
name: Deploy Digital Defense Platform

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Run tests
      run: npm run test
      
    - name: Build
      run: npm run build
      
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v20
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.ORG_ID }}
        vercel-project-id: ${{ secrets.PROJECT_ID }}
        working-directory: ./
```

## 🔄 Rollback Strategy

### Version Management:
1. **Tag releases:**
   ```bash
   git tag -a v1.0.0 -m "Release version 1.0.0"
   git push origin v1.0.0
   ```

2. **Automated rollback:**
   ```bash
   # Rollback to previous version
   vercel rollback <deployment-url>
   ```

## 📞 Support

For deployment issues:
- 📧 DevOps Team: devops@digitaldefense.app
- 🔧 Infrastructure Issues: [Create Issue](./issues)
- 📖 Documentation: [Deployment Docs](./docs/deployment)

---

**Deployment Checklist:**
- [ ] Environment variables configured
- [ ] HTTPS/SSL enabled
- [ ] Performance optimized
- [ ] Error tracking setup
- [ ] Monitoring configured
- [ ] Backup strategy in place
- [ ] Rollback plan ready