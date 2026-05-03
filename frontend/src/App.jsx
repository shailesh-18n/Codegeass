import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Home from './pages/Home';
import VoiceAssistant from './pages/VoiceAssistant';
import Learn from './pages/Learn';
import KYC from './pages/KYC';
import ScamCheck from './pages/ScamCheck';
import Transactions from './pages/Transactions';
import Emergency from './pages/Emergency';
import TrustShield from './pages/TrustShield';
import Tutorials from './pages/Tutorials';

import OfflineBanner from './components/OfflineBanner';
import EmergencyFAB from './components/EmergencyFAB';
import BottomNav from './components/BottomNav';

const RootRoute = () => {
  return !!localStorage.getItem('has_completed_onboarding') ? <Navigate to="/home" /> : <Onboarding />;
};

const ProtectedRoute = ({ children }) => {
  return !!localStorage.getItem('has_completed_onboarding') ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Router>
      <div className="w-full max-w-md mx-auto h-screen bg-gray-50 flex flex-col shadow-lg overflow-hidden relative">
        <OfflineBanner />
        <Routes>
          <Route path="/" element={<RootRoute />} />
          <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/voice" element={<VoiceAssistant />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/tutorials" element={<Tutorials />} />
          <Route path="/kyc" element={<KYC />} />
          <Route path="/scam-check" element={<ScamCheck />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/emergency" element={<Emergency />} />
          <Route path="/trust-shield" element={<TrustShield />} />
        </Routes>
        <EmergencyFAB />
        <BottomNav />
      </div>
    </Router>
  );
}

export default App;
