import React, { useState, useEffect } from 'react';
import CampaignMetricsCards from './components/CampaignMetricsCards';
import CampaignTable from './components/CampaignTable';
import CampaignMobileCards from './components/CampaignMobileCards';
import ActivityFeed from './components/ActivityFeed';
import DashboardToolbar from './components/DashboardToolbar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';



const CampaignDashboard = () => {
  const [currentFilter, setCurrentFilter] = useState('all');
  const [globalThrottle, setGlobalThrottle] = useState(500);
  const [filteredCampaigns, setFilteredCampaigns] = useState([]);

  // Mock data for campaigns
  const mockCampaigns = [
    {
      id: 1,
      name: "Campagne Prospection Tech",
      status: "active",
      prospects: 245,
      pendingSends: 42,
      recentResponses: 8,
      nextSend: new Date(Date.now() + 2 * 60 * 60 * 1000) // 2 hours from now
    },
    {
      id: 2,
      name: "Relance Clients Inactifs",
      status: "paused",
      prospects: 156,
      pendingSends: 0,
      recentResponses: 3,
      nextSend: null
    },
    {
      id: 3,
      name: "Campagne Partenaires",
      status: "active",
      prospects: 89,
      pendingSends: 15,
      recentResponses: 12,
      nextSend: new Date(Date.now() + 4 * 60 * 60 * 1000) // 4 hours from now
    },
    {
      id: 4,
      name: "Test Nouveau Produit",
      status: "draft",
      prospects: 67,
      pendingSends: 0,
      recentResponses: 0,
      nextSend: null
    },
    {
      id: 5,
      name: "Campagne Événement",
      status: "completed",
      prospects: 312,
      pendingSends: 0,
      recentResponses: 45,
      nextSend: null
    }
  ];

  // Mock metrics data
  const mockMetrics = {
    pendingEmails: 57,
    dailySent: 234,
    dailyLimit: globalThrottle,
    recentReplies: 23,
    activeCampaigns: mockCampaigns?.filter(c => c?.status === 'active')?.length
  };

  // Mock activity data
  const mockActivities = [
    {
      id: 1,
      type: "reply_received",
      description: "Réponse positive de jean.martin@techcorp.fr",
      campaignName: "Campagne Prospection Tech",
      timestamp: new Date(Date.now() - 15 * 60 * 1000) // 15 minutes ago
    },
    {
      id: 2,
      type: "email_sent",
      description: "Email de suivi envoyé à 12 prospects",
      campaignName: "Campagne Partenaires",
      timestamp: new Date(Date.now() - 45 * 60 * 1000) // 45 minutes ago
    },
    {
      id: 3,
      type: "campaign_paused",
      description: "Campagne mise en pause par l\'utilisateur",
      campaignName: "Relance Clients Inactifs",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000) // 2 hours ago
    },
    {
      id: 4,
      type: "reply_received",
      description: "Demande de désabonnement de marie.dubois@startup.io",
      campaignName: "Campagne Prospection Tech",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000) // 3 hours ago
    },
    {
      id: 5,
      type: "email_sent",
      description: "Séquence J+3 envoyée à 8 prospects",
      campaignName: "Campagne Partenaires",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000) // 4 hours ago
    },
    {
      id: 6,
      type: "error",
      description: "Erreur d\'envoi: quota Gmail atteint",
      campaignName: "Campagne Prospection Tech",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
    }
  ];

  // Filter campaigns based on current filter
  useEffect(() => {
    let filtered = mockCampaigns;
    if (currentFilter !== 'all') {
      filtered = mockCampaigns?.filter(campaign => campaign?.status === currentFilter);
    }
    setFilteredCampaigns(filtered);
  }, [currentFilter]);

  const handleCreateCampaign = () => {
    // Navigate to campaign creation
    window.location.href = '/campaign-settings';
  };

  const handleCampaignAction = (campaignId, action) => {
    console.log(`Action ${action} on campaign ${campaignId}`);
    // Here you would implement the actual campaign action logic
    // For now, we'll just show a notification
    alert(`Action "${action}" exécutée sur la campagne ${campaignId}`);
  };

  const handleNavigate = (path, params = {}) => {
    // In a real app, you'd use React Router with state
    const url = new URL(window.location.origin + path);
    Object.keys(params)?.forEach(key => {
      url?.searchParams?.set(key, params?.[key]);
    });
    window.location.href = url?.toString();
  };

  const handleFilterChange = (newFilter) => {
    setCurrentFilter(newFilter);
  };

  const handleThrottleChange = (newThrottle) => {
    setGlobalThrottle(newThrottle);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardToolbar
          onCreateCampaign={handleCreateCampaign}
          onFilterChange={handleFilterChange}
          onThrottleChange={handleThrottleChange}
          currentFilter={currentFilter}
          globalThrottle={globalThrottle}
        />

        <CampaignMetricsCards metrics={mockMetrics} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2">
            {/* Desktop Table View */}
            <div className="hidden lg:block">
              <CampaignTable
                campaigns={filteredCampaigns}
                onCampaignAction={handleCampaignAction}
                onNavigate={handleNavigate}
              />
            </div>

            {/* Mobile Card View */}
            <CampaignMobileCards
              campaigns={filteredCampaigns}
              onCampaignAction={handleCampaignAction}
              onNavigate={handleNavigate}
            />

            {filteredCampaigns?.length === 0 && (
              <div className="bg-card border border-border rounded-lg shadow-subtle p-12 text-center">
                <div className="w-16 h-16 bg-muted/30 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="Search" size={32} className="text-muted-foreground" />
                </div>
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Aucune campagne trouvée
                </h3>
                <p className="text-muted-foreground mb-6">
                  {currentFilter === 'all' ? "Commencez par créer votre première campagne d'email marketing." : `Aucune campagne avec le statut"${currentFilter}" n'a été trouvée.`
                  }
                </p>
                {currentFilter === 'all' && (
                  <Button
                    variant="default"
                    iconName="Plus"
                    iconPosition="left"
                    onClick={handleCreateCampaign}
                  >
                    Créer une campagne
                  </Button>
                )}
              </div>
            )}
          </div>

          <div className="xl:col-span-1">
            <ActivityFeed activities={mockActivities} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignDashboard;