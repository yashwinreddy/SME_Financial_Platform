import React, { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function FinancialUpload({ business, onAssessmentComplete }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [manualData, setManualData] = useState({
    revenue: '',
    expenses: '',
    assets: '',
    liabilities: '',
    cash_flow: ''
  });
  const [uploadMethod, setUploadMethod] = useState('manual'); // 'file' or 'manual'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleManualChange = (e) => {
    setManualData({
      ...manualData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileUpload = async (e) => {
    e.preventDefault();
    
    if (!selectedFile) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('business_id', business.id);

    try {
      const uploadResponse = await axios.post(`${API_BASE_URL}/upload-financial-data`, formData);
      
      // Now run assessment with uploaded data
      const assessmentResponse = await axios.post(`${API_BASE_URL}/assess-financial-health`, {
        business_id: business.id,
        financial_data: uploadResponse.data.data
      });

      setSuccess('Financial data uploaded and analyzed successfully!');
      onAssessmentComplete(assessmentResponse.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to upload and analyze data');
    } finally {
      setLoading(false);
    }
  };

  const handleManualSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const financialData = {
        revenue: parseFloat(manualData.revenue),
        expenses: parseFloat(manualData.expenses),
        assets: parseFloat(manualData.assets),
        liabilities: parseFloat(manualData.liabilities),
        cash_flow: parseFloat(manualData.cash_flow),
        net_profit: parseFloat(manualData.revenue) - parseFloat(manualData.expenses),
        equity: parseFloat(manualData.assets) - parseFloat(manualData.liabilities)
      };

      const response = await axios.post(`${API_BASE_URL}/assess-financial-health`, {
        business_id: business.id,
        financial_data: financialData
      });

      setSuccess('Financial analysis completed successfully!');
      onAssessmentComplete(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="card">
        <h2>Upload Financial Data for {business.name}</h2>
        
        <div style={{ marginBottom: '1.5rem' }}>
          <button 
            className={`btn ${uploadMethod === 'manual' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setUploadMethod('manual')}
            style={{ marginRight: '1rem' }}
          >
            Manual Entry
          </button>
          <button 
            className={`btn ${uploadMethod === 'file' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setUploadMethod('file')}
          >
            Upload File
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {uploadMethod === 'manual' ? (
          <form onSubmit={handleManualSubmit}>
            <div className="grid grid-2">
              <div className="form-group">
                <label htmlFor="revenue">Annual Revenue (₹) *</label>
                <input
                  type="number"
                  id="revenue"
                  name="revenue"
                  value={manualData.revenue}
                  onChange={handleManualChange}
                  required
                  placeholder="e.g., 10000000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="expenses">Annual Expenses (₹) *</label>
                <input
                  type="number"
                  id="expenses"
                  name="expenses"
                  value={manualData.expenses}
                  onChange={handleManualChange}
                  required
                  placeholder="e.g., 7500000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="assets">Total Assets (₹) *</label>
                <input
                  type="number"
                  id="assets"
                  name="assets"
                  value={manualData.assets}
                  onChange={handleManualChange}
                  required
                  placeholder="e.g., 5000000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="liabilities">Total Liabilities (₹) *</label>
                <input
                  type="number"
                  id="liabilities"
                  name="liabilities"
                  value={manualData.liabilities}
                  onChange={handleManualChange}
                  required
                  placeholder="e.g., 2000000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cash_flow">Monthly Cash Flow (₹) *</label>
                <input
                  type="number"
                  id="cash_flow"
                  name="cash_flow"
                  value={manualData.cash_flow}
                  onChange={handleManualChange}
                  required
                  placeholder="e.g., 100000"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading ? 'Analyzing...' : 'Analyze Financial Health'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleFileUpload}>
            <div className="form-group">
              <label>Upload Financial Statement (CSV/XLSX/PDF)</label>
              <div className="file-upload-area">
                <input
                  type="file"
                  accept=".csv,.xlsx,.pdf"
                  onChange={handleFileChange}
                  style={{ display: 'block', margin: '1rem auto' }}
                />
                {selectedFile && (
                  <p style={{ marginTop: '1rem', color: '#059669' }}>
                    Selected: {selectedFile.name}
                  </p>
                )}
                <p style={{ marginTop: '1rem', color: '#6b7280', fontSize: '0.875rem' }}>
                  Supported formats: CSV, XLSX, PDF
                </p>
              </div>
            </div>

            <button type="submit" className="btn btn-success" disabled={loading || !selectedFile}>
              {loading ? 'Processing...' : 'Upload & Analyze'}
            </button>
          </form>
        )}
      </div>

      <div className="card" style={{ background: '#eff6ff' }}>
        <h3>What happens next?</h3>
        <ul style={{ paddingLeft: '1.5rem', lineHeight: '1.8' }}>
          <li>AI analyzes your financial data using advanced algorithms</li>
          <li>Credit score calculated based on multiple financial metrics</li>
          <li>Risk assessment and identification of financial vulnerabilities</li>
          <li>Personalized recommendations for cost optimization</li>
          <li>Suitable financial products suggested based on your profile</li>
          <li>Industry benchmarking to compare your performance</li>
        </ul>
      </div>
    </div>
  );
}

export default FinancialUpload;
