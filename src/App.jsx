import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import GlobalStyle from './styles/GlobalStyle';
import { theme } from './styles/theme';
import Login from './views/Login';
import Signup from './views/Signup';
import ForgotPassword from './views/ForgotPassword';
import Dashboard from './views/Dashboard';
import Billing from './views/Billing';
import Settings from './views/Settings';
import Help from './views/Help';
import Pricing from './views/Pricing';
import FAQs from './views/FAQs';
import Contact from './views/Contact';
import HowItWorks from './views/HowItWorks';
import FreeTrials from './views/FreeTrials';
import AuthGuard from './components/AuthGuard';
import { Toaster } from 'react-hot-toast';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Toaster position="top-center" toastOptions={{ style: { fontSize: '1.05rem', fontFamily: 'Inter, Arial, sans-serif' } }} />
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/free-trials" element={<FreeTrials />} />

          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <AuthGuard>
              <Dashboard />
            </AuthGuard>
          } />
          <Route path="/billing" element={
            <AuthGuard>
              <Billing />
            </AuthGuard>
          } />
          <Route path="/settings" element={
            <AuthGuard>
              <Settings />
            </AuthGuard>
          } />
          <Route path="/help" element={
            <AuthGuard>
              <Help />
            </AuthGuard>
          } />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
