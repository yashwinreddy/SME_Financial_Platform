import React from 'react';

function AssessmentResults({ assessment, business }) {
  if (!assessment || !assessment.analysis) {
    return <div className="card">No assessment data available.</div>;
  }

  const analysis = assessment.analysis;

  return (
    <div>
      <div className="card">
        <h2>Comprehensive Financial Assessment</h2>
        <p style={{ color: '#6b7280' }}>
          <strong>{business.name}</strong> | Generated on {new Date(assessment.created_at).toLocaleString()}
        </p>
      </div>

      <div className="grid grid-2">
        <div className="card" style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)', color: 'white' }}>
          <h3 style={{ color: 'white' }}>Credit Score</h3>
          <div style={{ fontSize: '3rem', fontWeight: 'bold', margin: '1rem 0' }}>
            {analysis.credit_score || 'N/A'}
          </div>
          <p>out of 100</p>
        </div>

        <div className="card">
          <h3>Risk Assessment</h3>
          <div style={{ fontSize: '2rem', margin: '1rem 0' }}>
            <span className={`risk-badge ${(analysis.risk_level || '').toLowerCase()}`}>
              {analysis.risk_level || 'N/A'}
            </span>
          </div>
          <p style={{ color: '#6b7280' }}>Overall financial risk level</p>
        </div>
      </div>

      <div className="card">
        <h3>Executive Summary</h3>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#374151' }}>
          {analysis.executive_summary || 'No summary available.'}
        </p>
      </div>

      <div className="card">
        <h3>Identified Risk Factors</h3>
        {analysis.risk_factors && analysis.risk_factors.length > 0 ? (
          <div className="grid grid-2">
            {analysis.risk_factors.map((risk, index) => (
              <div key={index} style={{ 
                padding: '1rem', 
                background: '#fef3c7', 
                borderLeft: '4px solid #f59e0b',
                borderRadius: '4px',
                marginBottom: '0.5rem'
              }}>
                {risk}
              </div>
            ))}
          </div>
        ) : (
          <p>No significant risk factors identified.</p>
        )}
      </div>

      <div className="card">
        <h3>Cost Optimization Strategies</h3>
        {analysis.cost_optimization && analysis.cost_optimization.length > 0 ? (
          <ol style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            {analysis.cost_optimization.map((strategy, index) => (
              <li key={index} style={{ marginBottom: '1rem', fontSize: '1.05rem' }}>
                {strategy}
              </li>
            ))}
          </ol>
        ) : (
          <p>No optimization strategies available.</p>
        )}
      </div>

      {analysis.working_capital && (
        <div className="card">
          <h3>Working Capital Analysis</h3>
          <p style={{ marginBottom: '1rem', fontSize: '1.05rem' }}>
            {analysis.working_capital.analysis}
          </p>
          {analysis.working_capital.recommendations && (
            <>
              <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem' }}>Recommendations:</h4>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                {analysis.working_capital.recommendations.map((rec, index) => (
                  <li key={index} style={{ marginBottom: '0.5rem' }}>
                    {rec}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {analysis.financial_products && analysis.financial_products.length > 0 && (
        <div className="card">
          <h3>Recommended Financial Products</h3>
          <div className="grid grid-2">
            {analysis.financial_products.map((product, index) => (
              <div key={index} style={{ 
                padding: '1.5rem', 
                background: '#eff6ff', 
                borderRadius: '8px',
                border: '1px solid #3b82f6'
              }}>
                <h4 style={{ color: '#1e3a8a', marginBottom: '0.5rem' }}>
                  {product.product}
                </h4>
                <p style={{ color: '#374151', lineHeight: '1.6' }}>
                  {product.rationale}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {analysis.forecasting && (
        <div className="card">
          <h3>Financial Forecasting</h3>
          <div className="grid grid-2">
            <div>
              <h4>Revenue Trend</h4>
              <p>{analysis.forecasting.revenue_trend}</p>
            </div>
            <div>
              <h4>Expense Trend</h4>
              <p>{analysis.forecasting.expense_trend}</p>
            </div>
          </div>
          {analysis.forecasting.key_insights && (
            <>
              <h4 style={{ marginTop: '1.5rem', marginBottom: '0.75rem' }}>Key Insights:</h4>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
                {analysis.forecasting.key_insights.map((insight, index) => (
                  <li key={index}>{insight}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      {analysis.tax_optimization && analysis.tax_optimization.length > 0 && (
        <div className="card">
          <h3>Tax Optimization Suggestions</h3>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            {analysis.tax_optimization.map((suggestion, index) => (
              <li key={index} style={{ marginBottom: '0.75rem' }}>
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.industry_benchmarking && (
        <div className="card">
          <h3>Industry Benchmarking</h3>
          <div className="grid grid-3">
            <div>
              <h4 style={{ color: '#10b981' }}>Strengths</h4>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                {analysis.industry_benchmarking.strengths?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ color: '#ef4444' }}>Weaknesses</h4>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                {analysis.industry_benchmarking.weaknesses?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ color: '#3b82f6' }}>Opportunities</h4>
              <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.6' }}>
                {analysis.industry_benchmarking.opportunities?.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="card" style={{ background: '#d1fae5' }}>
        <h3>Priority Action Items</h3>
        {analysis.action_items && analysis.action_items.length > 0 ? (
          <ol style={{ paddingLeft: '1.5rem', lineHeight: '1.8', fontSize: '1.05rem' }}>
            {analysis.action_items.map((action, index) => (
              <li key={index} style={{ marginBottom: '0.75rem', fontWeight: '500' }}>
                {action}
              </li>
            ))}
          </ol>
        ) : (
          <p>No action items available.</p>
        )}
      </div>

      <div className="card" style={{ textAlign: 'center', background: '#f9fafb' }}>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
          This assessment was generated using AI-powered analysis. For specific financial advice, 
          please consult with a certified financial advisor.
        </p>
      </div>
    </div>
  );
}

export default AssessmentResults;
