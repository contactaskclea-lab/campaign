import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import CampaignSettings from './pages/campaign-settings';
import CampaignDashboard from './pages/campaign-dashboard';
import LoginPage from './pages/login';
import ProspectsManagement from './pages/prospects-management';
import EmailSequenceEditor from './pages/email-sequence-editor';
import EmailPreview from './pages/email-preview';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<CampaignDashboard />} />
        <Route path="/campaign-settings" element={<CampaignSettings />} />
        <Route path="/campaign-dashboard" element={<CampaignDashboard />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/prospects-management" element={<ProspectsManagement />} />
        <Route path="/email-sequence-editor" element={<EmailSequenceEditor />} />
        <Route path="/email-preview" element={<EmailPreview />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
