// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// FRONTIER TELEMED — Main Application
// A Frontier Biomed digital platform
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './AppContext';
import { PatientConnectPage } from './PatientConnect';
import { DoctorDashboardPage } from './DoctorDashboard';
import { PatientReviewPage } from './PatientReview';
import './App.css';

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/patient/connect" replace />} />
          <Route path="/patient/connect" element={<PatientConnectPage />} />
          <Route path="/doctor/dashboard" element={<DoctorDashboardPage />} />
          <Route path="/patient/review" element={<PatientReviewPage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
