import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import SettingsHeader from './components/SettingsHeader';
import TabNavigation from './components/TabNavigation';
import GeneralSettingsTab from './components/GeneralSettingsTab';
import SendingScheduleTab from './components/SendingScheduleTab';
import AdvancedOptionsTab from './components/AdvancedOptionsTab';
import Icon from '../../components/AppIcon';

const CampaignSettings = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [errors, setErrors] = useState({});
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Mock data for form
  const [formData, setFormData] = useState({
    // General Settings
    campaignName: "Campagne Prospection Q4 2025",
    senderName: "Marie Dubois",
    senderEmail: "marie.dubois@entreprise.fr",
    description: `Campagne de prospection ciblée pour le quatrième trimestre 2025.\nObjectif : Générer 50 démonstrations produit auprès des entreprises SaaS.\nCible : Directeurs Marketing et CTOs d'entreprises de 50-200 employés.`,
    industry: "SaaS B2B",
    conversionGoal: "Démonstration produit",
    status: "draft",
    startDate: "2025-01-20",
    endDate: "2025-03-31",

    // Sending Schedule
    sendingWindow: {
      startTime: "09:00",
      endTime: "17:00",
      timezone: "Europe/Paris"
    },
    workdaysOnly: true,
    respectHolidays: true,
    throttling: {
      emailsPerHour: 25,
      emailsPerDay: 150
    },
    sequenceDelays: {
      initialDelay: 3,
      initialUnit: "days",
      followUpDelay: 7,
      followUpUnit: "days"
    },

    // Advanced Options
    googleSheets: {
      selectedSheet: "sheet_001",
      prospectTab: "Prospects_Q4_2025",
      headerRow: 1,
      autoSync: true,
      autoCreateColumns: true
    },
    tracking: {
      level: "full",
      openTracking: true,
      clickTracking: true
    },
    unsubscribe: {
      pageType: "custom",
      customTitle: "Désabonnement - CampaignFlow",
      confirmationMessage: `Vous avez été désabonné avec succès de notre liste de diffusion.\n\nVous ne recevrez plus d'emails de notre part concernant cette campagne.\n\nMerci pour votre temps et votre attention.`,
      redirectUrl: "",
      sendConfirmation: true,
      updateSheets: true
    },
    advanced: {
      autoReplyDetection: true,
      emailValidation: true,
      bounceHandling: true,
      detailedLogging: true
    }
  });

  // Mock data for dropdowns
  const gmailAccounts = [
    {
      email: "marie.dubois@entreprise.fr",
      name: "Marie Dubois",
      isDefault: true
    },
    {
      email: "commercial@entreprise.fr",
      name: "Équipe Commerciale",
      isDefault: false
    },
    {
      email: "marketing@entreprise.fr",
      name: "Équipe Marketing",
      isDefault: false
    }
  ];

  const availableSheets = [
    {
      id: "sheet_001",
      name: "Prospects Q4 2025 - Principal",
      rowCount: 1247,
      lastModified: "15/01/2025"
    },
    {
      id: "sheet_002",
      name: "Base Prospects SaaS France",
      rowCount: 3891,
      lastModified: "12/01/2025"
    },
    {
      id: "sheet_003",
      name: "Leads Événements Tech",
      rowCount: 567,
      lastModified: "10/01/2025"
    }
  ];

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    setHasUnsavedChanges(true);
    
    // Clear field-specific errors
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // General Settings validation
    if (!formData?.campaignName?.trim()) {
      newErrors.campaignName = "Le nom de la campagne est requis";
    }
    if (!formData?.senderName?.trim()) {
      newErrors.senderName = "Le nom de l'expéditeur est requis";
    }
    if (!formData?.senderEmail) {
      newErrors.senderEmail = "L'email expéditeur est requis";
    }

    // Sending Schedule validation
    if (formData?.sendingWindow?.startTime >= formData?.sendingWindow?.endTime) {
      newErrors.startTime = "L'heure de début doit être antérieure à l'heure de fin";
    }
    if (formData?.throttling?.emailsPerHour < 1 || formData?.throttling?.emailsPerHour > 100) {
      newErrors.emailsPerHour = "Entre 1 et 100 emails par heure";
    }
    if (formData?.throttling?.emailsPerDay < 1 || formData?.throttling?.emailsPerDay > 500) {
      newErrors.emailsPerDay = "Entre 1 et 500 emails par jour";
    }

    // Advanced Options validation
    if (!formData?.googleSheets?.selectedSheet) {
      newErrors.selectedSheet = "Sélectionner une feuille Google Sheets";
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setHasUnsavedChanges(false);
      
      // Show success message (in a real app, you'd use a toast notification)
      alert('Paramètres sauvegardés avec succès !');
      
      // Navigate back to dashboard
      navigate('/campaign-dashboard');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      alert('Erreur lors de la sauvegarde. Veuillez réessayer.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    if (hasUnsavedChanges) {
      const confirmed = window.confirm(
        'Vous avez des modifications non sauvegardées. Êtes-vous sûr de vouloir quitter ?'
      );
      if (!confirmed) return;
    }
    navigate('/campaign-dashboard');
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  // Check for tab-specific errors
  const tabErrors = {
    general: !!(errors?.campaignName || errors?.senderName || errors?.senderEmail),
    schedule: !!(errors?.startTime || errors?.endTime || errors?.emailsPerHour || errors?.emailsPerDay),
    advanced: !!(errors?.selectedSheet)
  };

  // Handle browser back button
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e?.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <GeneralSettingsTab
            formData={formData}
            onFormChange={handleFormChange}
            errors={errors}
            gmailAccounts={gmailAccounts}
          />
        );
      case 'schedule':
        return (
          <SendingScheduleTab
            formData={formData}
            onFormChange={handleFormChange}
            errors={errors}
          />
        );
      case 'advanced':
        return (
          <AdvancedOptionsTab
            formData={formData}
            onFormChange={handleFormChange}
            errors={errors}
            availableSheets={availableSheets}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar isCollapsed={sidebarCollapsed} />
      <main className={`transition-all duration-300 ${
        sidebarCollapsed ? 'ml-16' : 'ml-64'
      } pt-16`}>
        <div className="h-full">
          {/* Settings Header */}
          <SettingsHeader
            campaignName={formData?.campaignName}
            campaignStatus={formData?.status}
            onSave={handleSave}
            onCancel={handleCancel}
            isSaving={isSaving}
            hasUnsavedChanges={hasUnsavedChanges}
          />

          {/* Tab Navigation */}
          <TabNavigation
            activeTab={activeTab}
            onTabChange={handleTabChange}
            hasErrors={tabErrors}
          />

          {/* Tab Content */}
          <div className="p-6">
            <div className="max-w-6xl mx-auto">
              {renderTabContent()}
            </div>
          </div>
        </div>
      </main>
      {/* Sidebar Toggle Button */}
      <button
        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        className="fixed left-4 bottom-4 w-10 h-10 bg-primary text-primary-foreground rounded-full shadow-floating hover:shadow-modal transition-all duration-200 flex items-center justify-center z-50"
        title={sidebarCollapsed ? 'Développer la sidebar' : 'Réduire la sidebar'}
      >
        <Icon 
          name={sidebarCollapsed ? "ChevronRight" : "ChevronLeft"} 
          size={20} 
        />
      </button>
    </div>
  );
};

export default CampaignSettings;