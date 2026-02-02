import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function Dashboard({ business, assessments, latestAssessment }) {
  if (!latestAssessment || !latestAssessment.analysis) {
    return (
      <div className="card">
        <h2>Dashboard for {business.name}</h2>
        <p>No assessment data available yet. Please upload financial data to generate your first assessment.</p>
      </div>
    );
  }

  const analysis = latestAssessment.analysis;

  // Prepare chart data from assessments history
  const chartData = assessments.slice(0, 6).reverse().map((assessment, index) => ({
    name: `Assessment ${index + 1}`,
    creditScore: assessment.credit_score || 0,
    date: new Date(assessment.created_at).toLocaleDateString()
  }));

  return (
    <div>
      <div className="card">
        <h2>Financial Dashboard - {business.name}</h2>
        <p style={{ color: '#6b7280' }}>Industry: {business.industry} | Size: {business.size}</p>
      </div>

      <div className="grid grid-3">
        <div className="metric-card">
          <div className="metric-label">Credit Score</div>
          <div className="metric-value" style={{ color: analysis.credit_score >= 70 ? '#10b981' : analysis.credit_score >= 50 ? '#f59e0b' : '#ef4444' }}>
            {analysis.credit_score || 'N/A'}
          </div>
          <div className="metric-label">out of 100</div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Risk Level</div>
          <div className="metric-value" style={{ fontSize: '1.75rem' }}>
            <span className={`risk-badge ${(analysis.risk_level || '').toLowerCase()}`}>
              {analysis.risk_level || 'N/A'}
            </span>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-label">Assessment Date</div>
          <div className="metric-value" style={{ fontSize: '1.25rem', color: '#6b7280' }}>
            {new Date(latestAssessment.created_at).toLocaleDateString()}
          </div>
        </div>
      </div>

      {chartData.length > 1 && (
        <div className="card">
          <h3>Credit Score Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="creditScore" stroke="#3b82f6" strokeWidth={2} name="Credit Score" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="grid grid-2">
        <div className="card">
          <h3>Key Risk Factors</h3>
          {analysis.risk_factors && analysis.risk_factors.length > 0 ? (
            <ul className="list">
              {analysis.risk_factors.map((risk, index) => (
                <li key={index} className="list-item" style={{ display: 'block', padding: '0.75rem 0' }}>
                  • {risk}
                </li>
              ))}
            </ul>
          ) : (
            <p>No significant risk factors identified.</p>
          )}
        </div>

        <div className="card">
          <h3>Cost Optimization Opportunities</h3>
          {analysis.cost_optimization && analysis.cost_optimization.length > 0 ? (
            <ul className="list">
              {analysis.cost_optimization.map((item, index) => (
                <li key={index} className="list-item" style={{ display: 'block', padding: '0.75rem 0' }}>
                  • {item}
                </li>
              ))}
            </ul>
          ) : (
            <p>No optimization opportunities identified.</p>
          )}
        </div>
      </div>

      <div className="card">
        <h3>Executive Summary</h3>
        <p style={{ lineHeight: '1.8', color: '#374151' }}>
          {analysis.executive_summary || 'No summary available.'}
        </p>
      </div>

      <div className="card">
        <h3>Top Action Items</h3>
        {analysis.action_items && analysis.action_items.length > 0 ? (
          <ol style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
            {analysis.action_items.map((action, index) => (
              <li key={index} style={{ marginBottom: '0.5rem' }}>
                {action}
              </li>
            ))}
          </ol>
        ) : (
          <p>No action items available.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
