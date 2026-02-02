from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
import os
from dotenv import load_dotenv
from datetime import datetime
import json
from werkzeug.utils import secure_filename
import pandas as pd
from anthropic import Anthropic

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuration
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'postgresql://localhost/sme_finance')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size
app.config['UPLOAD_FOLDER'] = 'uploads'

db = SQLAlchemy(app)

# Initialize Anthropic client
anthropic_client = Anthropic(api_key=os.getenv('ANTHROPIC_API_KEY'))

# Database Models
class Business(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    industry = db.Column(db.String(100))
    size = db.Column(db.String(50))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    assessments = db.relationship('Assessment', backref='business', lazy=True)

class Assessment(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    business_id = db.Column(db.Integer, db.ForeignKey('business.id'), nullable=False)
    financial_data = db.Column(db.Text)
    analysis_results = db.Column(db.Text)
    credit_score = db.Column(db.Float)
    risk_level = db.Column(db.String(50))
    recommendations = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

# Create tables
with app.app_context():
    db.create_all()

# Helper Functions
def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in {'csv', 'xlsx', 'pdf'}

def process_financial_data(file_path, file_type):
    """Process uploaded financial files"""
    if file_type == 'csv':
        df = pd.read_csv(file_path)
    elif file_type == 'xlsx':
        df = pd.read_excel(file_path)
    else:
        return None
    
    return df.to_dict('records')

def analyze_with_claude(financial_data, business_info):
    """Use Claude AI to analyze financial data"""
    
    prompt = f"""Analyze the following financial data for an SME in the {business_info.get('industry', 'General')} industry.

Business Information:
- Name: {business_info.get('name')}
- Industry: {business_info.get('industry')}
- Size: {business_info.get('size')}

Financial Data Summary:
{json.dumps(financial_data, indent=2)}

Please provide a comprehensive financial health assessment including:

1. **Credit Score Assessment** (0-100 scale)
   - Calculate based on revenue stability, debt-to-equity ratio, cash flow health
   - Provide the numeric score

2. **Risk Level Classification** (Low/Medium/High)
   - Identify key financial risks
   - Assess liquidity risks, operational risks, and market risks

3. **Cost Optimization Strategies**
   - Identify areas of excessive spending
   - Suggest 3-5 actionable cost reduction strategies

4. **Working Capital Optimization**
   - Analyze cash conversion cycle
   - Recommend improvements in receivables and payables management

5. **Financial Product Recommendations**
   - Suggest suitable loans, credit lines, or financial instruments
   - Match recommendations to business needs and risk profile

6. **Financial Forecasting**
   - Project revenue and expenses for next 6-12 months
   - Identify seasonal patterns and growth opportunities

7. **Tax Compliance & Optimization**
   - Highlight potential tax deductions
   - Suggest compliance improvements

8. **Industry Benchmarking**
   - Compare key metrics against industry standards
   - Identify competitive advantages and gaps

Please format your response as a JSON object with the following structure:
{{
  "credit_score": <number 0-100>,
  "risk_level": "<Low/Medium/High>",
  "risk_factors": ["factor1", "factor2", ...],
  "cost_optimization": ["strategy1", "strategy2", ...],
  "working_capital": {{
    "analysis": "...",
    "recommendations": ["rec1", "rec2", ...]
  }},
  "financial_products": [
    {{"product": "...", "rationale": "..."}}
  ],
  "forecasting": {{
    "revenue_trend": "...",
    "expense_trend": "...",
    "key_insights": ["insight1", "insight2", ...]
  }},
  "tax_optimization": ["suggestion1", "suggestion2", ...],
  "industry_benchmarking": {{
    "strengths": ["strength1", ...],
    "weaknesses": ["weakness1", ...],
    "opportunities": ["opp1", ...]
  }},
  "executive_summary": "Brief overview of financial health",
  "action_items": ["action1", "action2", ...]
}}"""

    try:
        message = anthropic_client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=4000,
            messages=[
                {"role": "user", "content": prompt}
            ]
        )
        
        response_text = message.content[0].text
        
        # Extract JSON from response
        import re
        json_match = re.search(r'\{.*\}', response_text, re.DOTALL)
        if json_match:
            analysis = json.loads(json_match.group())
            return analysis
        else:
            return {"error": "Failed to parse AI response"}
            
    except Exception as e:
        return {"error": str(e)}

# API Routes
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "healthy", "timestamp": datetime.utcnow().isoformat()})

@app.route('/api/businesses', methods=['POST'])
def create_business():
    data = request.json
    
    business = Business(
        name=data.get('name'),
        industry=data.get('industry'),
        size=data.get('size')
    )
    
    db.session.add(business)
    db.session.commit()
    
    return jsonify({
        "id": business.id,
        "name": business.name,
        "industry": business.industry,
        "message": "Business created successfully"
    }), 201

@app.route('/api/businesses', methods=['GET'])
def get_businesses():
    businesses = Business.query.all()
    return jsonify([{
        "id": b.id,
        "name": b.name,
        "industry": b.industry,
        "size": b.size,
        "created_at": b.created_at.isoformat()
    } for b in businesses])

@app.route('/api/upload-financial-data', methods=['POST'])
def upload_financial_data():
    if 'file' not in request.files:
        return jsonify({"error": "No file provided"}), 400
    
    file = request.files['file']
    business_id = request.form.get('business_id')
    
    if not business_id:
        return jsonify({"error": "Business ID required"}), 400
    
    if file.filename == '':
        return jsonify({"error": "No file selected"}), 400
    
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file_type = filename.rsplit('.', 1)[1].lower()
        
        os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(file_path)
        
        # Process file
        financial_data = process_financial_data(file_path, file_type)
        
        if financial_data:
            return jsonify({
                "message": "File processed successfully",
                "records": len(financial_data),
                "data": financial_data[:5]  # Return first 5 records as sample
            })
        else:
            return jsonify({"error": "Failed to process file"}), 400
    
    return jsonify({"error": "Invalid file type"}), 400

@app.route('/api/assess-financial-health', methods=['POST'])
def assess_financial_health():
    data = request.json
    
    business_id = data.get('business_id')
    financial_data = data.get('financial_data')
    
    if not business_id or not financial_data:
        return jsonify({"error": "Business ID and financial data required"}), 400
    
    business = Business.query.get(business_id)
    if not business:
        return jsonify({"error": "Business not found"}), 404
    
    # Prepare business info for analysis
    business_info = {
        "name": business.name,
        "industry": business.industry,
        "size": business.size
    }
    
    # Analyze with Claude
    analysis_results = analyze_with_claude(financial_data, business_info)
    
    if "error" in analysis_results:
        return jsonify({"error": analysis_results["error"]}), 500
    
    # Save assessment
    assessment = Assessment(
        business_id=business_id,
        financial_data=json.dumps(financial_data),
        analysis_results=json.dumps(analysis_results),
        credit_score=analysis_results.get('credit_score'),
        risk_level=analysis_results.get('risk_level'),
        recommendations=json.dumps(analysis_results.get('action_items', []))
    )
    
    db.session.add(assessment)
    db.session.commit()
    
    return jsonify({
        "assessment_id": assessment.id,
        "analysis": analysis_results
    })

@app.route('/api/assessments/<int:business_id>', methods=['GET'])
def get_assessments(business_id):
    assessments = Assessment.query.filter_by(business_id=business_id).order_by(Assessment.created_at.desc()).all()
    
    return jsonify([{
        "id": a.id,
        "credit_score": a.credit_score,
        "risk_level": a.risk_level,
        "created_at": a.created_at.isoformat(),
        "analysis": json.loads(a.analysis_results) if a.analysis_results else None
    } for a in assessments])

@app.route('/api/quick-analysis', methods=['POST'])
def quick_analysis():
    """Quick analysis endpoint for demo/testing"""
    data = request.json
    
    sample_financial_data = {
        "revenue": data.get('revenue', 1000000),
        "expenses": data.get('expenses', 750000),
        "assets": data.get('assets', 500000),
        "liabilities": data.get('liabilities', 200000),
        "cash_flow": data.get('cash_flow', 100000)
    }
    
    business_info = {
        "name": data.get('business_name', 'Sample Business'),
        "industry": data.get('industry', 'General'),
        "size": data.get('size', 'Small')
    }
    
    analysis = analyze_with_claude(sample_financial_data, business_info)
    
    return jsonify(analysis)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
