import React, { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const INDUSTRIES = [
  'Manufacturing',
  'Retail',
  'Agriculture',
  'Services',
  'Logistics',
  'E-commerce',
  'Healthcare',
  'Technology',
  'Construction',
  'Food & Beverage',
  'Other'
];

const BUSINESS_SIZES = [
  'Micro (1-10 employees)',
  'Small (11-50 employees)',
  'Medium (51-250 employees)'
];

function BusinessSetup({ onBusinessCreated, businesses, onBusinessSelect }) {
  const [formData, setFormData] = useState({
    name: '',
    industry: '',
    size: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post(`${API_BASE_URL}/businesses`, formData);
      setSuccess('Business created successfully!');
      setFormData({ name: '', industry: '', size: '' });
      onBusinessCreated(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create business');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="card">
        <h2>Create New Business Profile</h2>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Business Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Enter your business name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="industry">Industry *</label>
            <select
              id="industry"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              required
            >
              <option value="">Select industry</option>
              {INDUSTRIES.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="size">Business Size *</label>
            <select
              id="size"
              name="size"
              value={formData.size}
              onChange={handleChange}
              required
            >
              <option value="">Select business size</option>
              {BUSINESS_SIZES.map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Business Profile'}
          </button>
        </form>
      </div>

      {businesses.length > 0 && (
        <div className="card">
          <h2>Existing Businesses</h2>
          <div className="grid grid-2">
            {businesses.map(business => (
              <div 
                key={business.id} 
                className="business-card"
                onClick={() => onBusinessSelect(business)}
              >
                <h3>{business.name}</h3>
                <p><strong>Industry:</strong> {business.industry}</p>
                <p><strong>Size:</strong> {business.size}</p>
                <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>
                  Created: {new Date(business.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default BusinessSetup;
