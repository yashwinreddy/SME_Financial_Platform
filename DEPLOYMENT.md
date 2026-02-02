# Deployment Guide - SME Financial Health Platform

## Overview

This guide provides step-by-step instructions for deploying the SME Financial Health Assessment Platform to various cloud providers.

## Prerequisites

- GitHub account (for code hosting)
- Anthropic API key
- Cloud provider account (choose one):
  - Render.com (Recommended - Free tier available)
  - Heroku
  - Railway.app
  - DigitalOcean
  - AWS

## Option 1: Render.com (Recommended)

### Why Render?
- Free tier available
- Easy deployment from GitHub
- Automatic SSL certificates
- PostgreSQL database included
- Simple environment variable management

### Deployment Steps

#### 1. Prepare Your Repository

```bash
# Initialize git repository
git init
git add .
git commit -m "Initial commit"

# Create GitHub repository and push
git remote add origin https://github.com/yourusername/sme-finance-platform.git
git push -u origin main
```

#### 2. Deploy Backend on Render

1. Go to https://render.com and sign up/login
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `sme-finance-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `gunicorn --bind 0.0.0.0:$PORT --workers 4 --timeout 120 app:app`
   - **Instance Type**: Free

5. Add Environment Variables:
   ```
   ANTHROPIC_API_KEY=your_api_key_here
   DATABASE_URL=(will be auto-filled by Render PostgreSQL)
   FLASK_ENV=production
   ```

6. Click "Create Web Service"

#### 3. Add PostgreSQL Database

1. In Render Dashboard, click "New +" → "PostgreSQL"
2. Configure:
   - **Name**: `sme-finance-db`
   - **Database**: `sme_finance`
   - **User**: `smeuser`
   - **Instance Type**: Free

3. Once created, copy the "Internal Database URL"
4. Go back to your backend web service
5. Add environment variable:
   ```
   DATABASE_URL=<paste internal database URL>
   ```

#### 4. Deploy Frontend on Render

1. Click "New +" → "Static Site"
2. Connect your GitHub repository
3. Configure:
   - **Name**: `sme-finance-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`

4. Add Environment Variables:
   ```
   REACT_APP_API_URL=https://sme-finance-backend.onrender.com/api
   ```

5. Click "Create Static Site"

#### 5. Update Backend CORS

Update your backend `app.py` to allow your frontend domain:

```python
CORS(app, resources={
    r"/api/*": {
        "origins": ["https://your-frontend-url.onrender.com"]
    }
})
```

Commit and push changes - Render will auto-deploy.

### Your Live URLs

- **Frontend**: https://sme-finance-frontend.onrender.com
- **Backend API**: https://sme-finance-backend.onrender.com/api
- **Health Check**: https://sme-finance-backend.onrender.com/api/health

---

## Option 2: Railway.app

### Deployment Steps

#### 1. Install Railway CLI

```bash
npm install -g @railway/cli
railway login
```

#### 2. Deploy Backend

```bash
cd backend
railway init
railway add
# Select PostgreSQL
railway up
railway variables set ANTHROPIC_API_KEY=your_key_here
```

#### 3. Deploy Frontend

```bash
cd ../frontend
railway init
railway variables set REACT_APP_API_URL=https://your-backend.railway.app/api
railway up
```

---

## Option 3: Heroku

### Deployment Steps

#### 1. Install Heroku CLI

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

heroku login
```

#### 2. Create Backend App

```bash
cd backend
heroku create sme-finance-backend

# Add PostgreSQL
heroku addons:create heroku-postgresql:mini

# Set environment variables
heroku config:set ANTHROPIC_API_KEY=your_key_here
heroku config:set FLASK_ENV=production

# Create Procfile
echo "web: gunicorn --bind 0.0.0.0:\$PORT --workers 4 --timeout 120 app:app" > Procfile

# Deploy
git init
git add .
git commit -m "Backend deployment"
heroku git:remote -a sme-finance-backend
git push heroku main
```

#### 3. Create Frontend App

```bash
cd ../frontend
heroku create sme-finance-frontend

# Set build pack
heroku buildpacks:set heroku/nodejs

# Set environment variable
heroku config:set REACT_APP_API_URL=https://sme-finance-backend.herokuapp.com/api

# Create static.json for routing
cat > static.json << EOF
{
  "root": "build/",
  "routes": {
    "/**": "index.html"
  }
}
EOF

# Add script to package.json
# In package.json, add to scripts:
# "heroku-postbuild": "npm run build"

# Deploy
git init
git add .
git commit -m "Frontend deployment"
heroku git:remote -a sme-finance-frontend
git push heroku main
```

---

## Option 4: DigitalOcean App Platform

### Deployment Steps

1. Push your code to GitHub
2. Go to DigitalOcean App Platform
3. Click "Create App"
4. Connect your GitHub repository
5. DigitalOcean will auto-detect your services
6. Configure environment variables in the dashboard
7. Click "Launch App"

---

## Option 5: AWS (Advanced)

### Architecture
- **Frontend**: S3 + CloudFront
- **Backend**: ECS (Fargate) or Elastic Beanstalk
- **Database**: RDS PostgreSQL
- **API Gateway**: Application Load Balancer

### Deployment Steps

#### 1. Deploy Backend on ECS

```bash
# Build and push Docker image
aws ecr create-repository --repository-name sme-finance-backend
docker build -t sme-finance-backend ./backend
docker tag sme-finance-backend:latest <account-id>.dkr.ecr.<region>.amazonaws.com/sme-finance-backend:latest
aws ecr get-login-password | docker login --username AWS --password-stdin <account-id>.dkr.ecr.<region>.amazonaws.com
docker push <account-id>.dkr.ecr.<region>.amazonaws.com/sme-finance-backend:latest

# Create ECS task definition, service, and cluster
# (Use AWS Console or CloudFormation template)
```

#### 2. Create RDS PostgreSQL

```bash
aws rds create-db-instance \
    --db-instance-identifier sme-finance-db \
    --db-instance-class db.t3.micro \
    --engine postgres \
    --master-username smeuser \
    --master-user-password <password> \
    --allocated-storage 20
```

#### 3. Deploy Frontend to S3 + CloudFront

```bash
cd frontend
npm run build

# Create S3 bucket
aws s3 mb s3://sme-finance-frontend

# Upload build files
aws s3 sync build/ s3://sme-finance-frontend

# Configure CloudFront distribution
# (Use AWS Console)
```

---

## Post-Deployment Checklist

- [ ] Verify backend health endpoint responds
- [ ] Test database connection
- [ ] Create a test business profile
- [ ] Upload sample financial data
- [ ] Generate a test assessment
- [ ] Check all API endpoints
- [ ] Verify frontend loads correctly
- [ ] Test mobile responsiveness
- [ ] Set up SSL certificates (auto on most platforms)
- [ ] Configure custom domain (optional)
- [ ] Set up monitoring and alerts
- [ ] Configure backup strategy
- [ ] Review security settings
- [ ] Test file upload functionality
- [ ] Verify CORS settings

---

## Environment Variables Reference

### Backend
```
ANTHROPIC_API_KEY=sk-ant-xxxxx
DATABASE_URL=postgresql://user:pass@host:5432/db
FLASK_ENV=production
SECRET_KEY=random-secret-key
```

### Frontend
```
REACT_APP_API_URL=https://your-backend-url.com/api
```

---

## Monitoring and Maintenance

### Health Checks

Set up monitoring on:
- `/api/health` endpoint
- Database connectivity
- API response times
- Error rates

### Logging

Enable application logging:
```python
import logging
logging.basicConfig(level=logging.INFO)
```

### Database Backups

- **Render**: Automatic daily backups
- **Heroku**: Automatic backups with paid plans
- **AWS RDS**: Configure automated backups

---

## Troubleshooting

### Backend won't start
- Check environment variables are set correctly
- Verify database connection string
- Check logs: `heroku logs --tail` or equivalent

### Frontend shows API errors
- Verify REACT_APP_API_URL is correct
- Check CORS settings in backend
- Ensure backend is running

### Database connection fails
- Verify DATABASE_URL format
- Check database is running
- Verify network/security group settings (AWS)

### File upload fails
- Check file size limits
- Verify upload directory permissions
- Check CORS headers for multipart/form-data

---

## Scaling Considerations

### Vertical Scaling
- Upgrade instance sizes as needed
- Add more workers to gunicorn

### Horizontal Scaling
- Add multiple backend instances
- Use load balancer
- Implement session storage (Redis)

### Database Scaling
- Connection pooling
- Read replicas for analytics
- Periodic archiving of old data

---

## Security Best Practices

1. **API Keys**: Never commit to git, use environment variables
2. **HTTPS**: Always use SSL in production
3. **CORS**: Restrict to specific domains
4. **Input Validation**: Validate all user inputs
5. **Rate Limiting**: Implement API rate limits
6. **Database**: Use strong passwords, limit access
7. **File Uploads**: Validate file types and sizes
8. **Authentication**: Add user authentication (future enhancement)

---

## Cost Optimization

### Free Tier Options
- **Render**: Free for both backend and database
- **Railway**: $5/month credit free
- **Heroku**: Limited free dynos
- **Vercel/Netlify**: Free for frontend hosting

### Recommended Production Setup
- **Backend**: Render Standard ($7/month)
- **Database**: Render PostgreSQL Starter ($7/month)
- **Frontend**: Vercel/Netlify (Free)
- **Total**: ~$14/month

---

## Next Steps

1. Deploy to your chosen platform
2. Test thoroughly
3. Set up custom domain
4. Configure monitoring
5. Plan for user authentication
6. Implement additional features

---

For questions or issues, please refer to the main README or create an issue on GitHub.
