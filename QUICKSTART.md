# Quick Start Guide - SME Financial Platform

## 5-Minute Setup

### Prerequisites
✅ Docker installed
✅ Anthropic API key ([Get one here](https://console.anthropic.com/))

### Step 1: Clone & Configure (1 minute)

```bash
# Clone repository
git clone <your-repo-url>
cd sme-financial-platform

# Create environment file
echo "ANTHROPIC_API_KEY=your_actual_api_key_here" > .env
```

### Step 2: Launch (2 minutes)

```bash
# Build and start all services
docker-compose up -d

# Wait for services to be ready (check status)
docker-compose ps
```

### Step 3: Access & Test (2 minutes)

1. **Open Browser**: http://localhost

2. **Create Business**:
   - Click "Business Setup"
   - Name: "Test Company"
   - Industry: "Retail"
   - Size: "Small (11-50 employees)"
   - Click "Create Business Profile"

3. **Upload Data**:
   - Click "Upload Data"
   - Select "Manual Entry"
   - Enter sample values:
     - Revenue: 10000000
     - Expenses: 7500000
     - Assets: 5000000
     - Liabilities: 2000000
     - Cash Flow: 100000
   - Click "Analyze Financial Health"

4. **View Results**:
   - Wait ~10 seconds for AI analysis
   - View Dashboard
   - Check Latest Assessment

### That's it! 🎉

Your platform is now running locally.

## Next Steps

### Customize Your Instance
- Modify the UI in `frontend/src/`
- Adjust AI prompts in `backend/app.py`
- Add new industries or features

### Deploy to Production
See [DEPLOYMENT.md](DEPLOYMENT.md) for cloud deployment options:
- **Easiest**: Render.com (free tier)
- **Advanced**: AWS, DigitalOcean, Heroku

### Test Sample Data
Upload the sample CSV:
```
sample-data/sample_financial_data.csv
```

### Explore API
- Health check: http://localhost:5000/api/health
- Swagger docs: (can be added)

## Troubleshooting

### Services not starting?
```bash
# Check logs
docker-compose logs

# Restart
docker-compose restart
```

### API key not working?
```bash
# Verify .env file
cat .env

# Should show: ANTHROPIC_API_KEY=sk-ant-...
```

### Database connection error?
```bash
# Recreate database
docker-compose down -v
docker-compose up -d
```

### Frontend shows errors?
- Check browser console
- Verify backend is running: http://localhost:5000/api/health
- Check CORS settings in app.py

## Common Tasks

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
```

### Stop Services
```bash
docker-compose down

# Remove volumes too
docker-compose down -v
```

### Update Code
```bash
git pull
docker-compose up -d --build
```

### Backup Database
```bash
docker-compose exec postgres pg_dump -U smeuser sme_finance > backup.sql
```

### Restore Database
```bash
cat backup.sql | docker-compose exec -T postgres psql -U smeuser sme_finance
```

## Development Mode

### Backend Development
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```

### Frontend Development
```bash
cd frontend
npm install
npm start
```

## Support

- **Documentation**: See README.md
- **Deployment**: See DEPLOYMENT.md
- **Issues**: Create GitHub issue
- **Questions**: Check existing issues first

## Sample Use Cases

### Use Case 1: Manufacturing Company
```
Revenue: ₹50,000,000
Expenses: ₹35,000,000
Assets: ₹25,000,000
Liabilities: ₹10,000,000
Cash Flow: ₹500,000
```

### Use Case 2: E-commerce Startup
```
Revenue: ₹5,000,000
Expenses: ₹4,500,000
Assets: ₹2,000,000
Liabilities: ₹1,500,000
Cash Flow: ₹50,000
```

### Use Case 3: Service Business
```
Revenue: ₹15,000,000
Expenses: ₹10,000,000
Assets: ₹8,000,000
Liabilities: ₹3,000,000
Cash Flow: ₹200,000
```

## Performance Tips

1. **Database**: Use connection pooling in production
2. **API**: Implement caching for repeated analyses
3. **Frontend**: Enable lazy loading for components
4. **Scaling**: Add more Gunicorn workers

## Security Checklist

- [x] Environment variables not in git
- [x] HTTPS in production
- [x] CORS configured properly
- [x] Input validation enabled
- [x] File upload limits set
- [ ] Add user authentication (future)
- [ ] Implement rate limiting (future)

---

**Ready to deploy?** → See [DEPLOYMENT.md](DEPLOYMENT.md)

**Need help?** → Create an issue on GitHub

**Want to contribute?** → See [CONTRIBUTING.md](CONTRIBUTING.md) (if exists)
