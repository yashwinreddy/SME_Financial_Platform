import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashboard from './components/Dashboard';
import BusinessSetup from './components/BusinessSetup';
import FinancialUpload from './components/FinancialUpload';
import AssessmentResults from './components/AssessmentResults';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [currentView, setCurrentView] = useState('setup');
  const [businesses, setBusinesses] = useState([]);
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [assessments, setAssessments] = useState([]);
  const [latestAssessment, setLatestAssessment] = useState(null);

  useEffect(() => {
    loadBusinesses();
  }, []);

  const loadBusinesses = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/businesses`);
      setBusinesses(response.data);
    } catch (error) {
      console.error('Error loading businesses:', error);
    }
  };

  const loadAssessments = async (businessId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/assessments/${businessId}`);
      setAssessments(response.data);
      if (response.data.length > 0) {
        setLatestAssessment(response.data[0]);
      }
    } catch (error) {
      console.error('Error loading assessments:', error);
    }
  };

  const handleBusinessCreated = (business) => {
    setSelectedBusiness(business);
    setBusinesses([...businesses, business]);
    setCurrentView('upload');
  };

  const handleBusinessSelect = (business) => {
    setSelectedBusiness(business);
    loadAssessments(business.id);
    setCurrentView('dashboard');
  };

  const handleAssessmentComplete = (assessment) => {
    setLatestAssessment(assessment);
    setCurrentView('results');
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>SME Financial Health Platform</h1>
        <p>AI-Powered Financial Analysis & Advisory</p>
      </header>

      <nav className="app-nav">
        <button 
          className={currentView === 'setup' ? 'active' : ''}
          onClick={() => setCurrentView('setup')}
        >
          Business Setup
        </button>
        {selectedBusiness && (
          <>
            <button 
              className={currentView === 'upload' ? 'active' : ''}
              onClick={() => setCurrentView('upload')}
            >
              Upload Data
            </button>
            <button 
              className={currentView === 'dashboard' ? 'active' : ''}
              onClick={() => setCurrentView('dashboard')}
            >
              Dashboard
            </button>
            {latestAssessment && (
              <button 
                className={currentView === 'results' ? 'active' : ''}
                onClick={() => setCurrentView('results')}
              >
                Latest Assessment
              </button>
            )}
          </>
        )}
      </nav>

      <main className="app-main">
        {currentView === 'setup' && (
          <BusinessSetup 
            onBusinessCreated={handleBusinessCreated}
            businesses={businesses}
            onBusinessSelect={handleBusinessSelect}
          />
        )}

        {currentView === 'upload' && selectedBusiness && (
          <FinancialUpload 
            business={selectedBusiness}
            onAssessmentComplete={handleAssessmentComplete}
          />
        )}

        {currentView === 'dashboard' && selectedBusiness && (
          <Dashboard 
            business={selectedBusiness}
            assessments={assessments}
            latestAssessment={latestAssessment}
          />
        )}

        {currentView === 'results' && latestAssessment && (
          <AssessmentResults 
            assessment={latestAssessment}
            business={selectedBusiness}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Secure, AI-powered financial analysis for SMEs</p>
      </footer>
    </div>
  );
}

export default App;
