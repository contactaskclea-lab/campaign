import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, className = '' }) => {
  const [activePath, setActivePath] = useState('');
  const [selectedCampaign, setSelectedCampaign] = useState('Campaign Alpha');
  const [isCampaignSelectorOpen, setIsCampaignSelectorOpen] = useState(false);

  const campaigns = [
    { id: 1, name: 'Campaign Alpha', status: 'active' },
    { id: 2, name: 'Campaign Beta', status: 'paused' },
    { id: 3, name: 'Campaign Gamma', status: 'draft' },
  ];

  const navigationItems = [
    {
      label: 'Tableau de Bord',
      path: '/campaign-dashboard',
      icon: 'BarChart3',
      description: 'Vue d\'ensemble des campagnes'
    },
    {
      label: 'Gestion des Campagnes',
      icon: 'Settings',
      description: 'Configuration des campagnes',
      children: [
        {
          label: 'Paramètres',
          path: '/campaign-settings',
          icon: 'Sliders',
          description: 'Configuration générale'
        },
        {
          label: 'Éditeur de Séquence',
          path: '/email-sequence-editor',
          icon: 'Mail',
          description: 'Création de séquences email'
        }
      ]
    },
    {
      label: 'Aperçu Email',
      path: '/email-preview',
      icon: 'Eye',
      description: 'Prévisualisation des emails'
    },
    {
      label: 'Gestion des Prospects',
      path: '/prospects-management',
      icon: 'Users',
      description: 'Synchronisation Google Sheets'
    }
  ];

  useEffect(() => {
    setActivePath(window.location?.pathname);
  }, []);

  const handleNavigation = (path) => {
    setActivePath(path);
    window.location.href = path;
  };

  const toggleCampaignSelector = () => {
    setIsCampaignSelectorOpen(!isCampaignSelectorOpen);
  };

  const selectCampaign = (campaign) => {
    setSelectedCampaign(campaign?.name);
    setIsCampaignSelectorOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success';
      case 'paused':
        return 'bg-warning';
      case 'draft':
        return 'bg-muted-foreground';
      default:
        return 'bg-muted-foreground';
    }
  };

  const isPathActive = (path) => {
    return activePath === path;
  };

  const hasActiveChild = (children) => {
    return children?.some(child => isPathActive(child?.path));
  };

  return (
    <>
      <aside className={`fixed left-0 top-0 h-full bg-card border-r border-border z-100 transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      } ${className}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center h-16 px-4 border-b border-border">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center flex-shrink-0">
                <Icon name="Zap" size={20} color="var(--color-primary-foreground)" />
              </div>
              {!isCollapsed && (
                <h1 className="text-lg font-semibold text-foreground">CampaignFlow</h1>
              )}
            </div>
          </div>

          {/* Campaign Context Selector */}
          {!isCollapsed && (
            <div className="p-4 border-b border-border">
              <div className="relative">
                <button
                  onClick={toggleCampaignSelector}
                  className="w-full flex items-center justify-between p-3 bg-muted/30 hover:bg-muted/50 rounded-md transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${getStatusColor(campaigns?.find(c => c?.name === selectedCampaign)?.status)}`} />
                    <span className="text-sm font-medium text-foreground truncate">
                      {selectedCampaign}
                    </span>
                  </div>
                  <Icon 
                    name={isCampaignSelectorOpen ? "ChevronUp" : "ChevronDown"} 
                    size={16} 
                    className="text-muted-foreground flex-shrink-0" 
                  />
                </button>

                {isCampaignSelectorOpen && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-md shadow-floating z-200 animate-fade-in">
                    <div className="py-1">
                      {campaigns?.map((campaign) => (
                        <button
                          key={campaign?.id}
                          onClick={() => selectCampaign(campaign)}
                          className="flex items-center w-full px-3 py-2 text-sm hover:bg-muted/50 transition-colors"
                        >
                          <div className={`w-2 h-2 rounded-full mr-3 ${getStatusColor(campaign?.status)}`} />
                          <span className="text-popover-foreground">{campaign?.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {navigationItems?.map((item, index) => (
              <div key={index}>
                {item?.children ? (
                  <div className="space-y-1">
                    <div className={`flex items-center px-3 py-2 rounded-md ${
                      hasActiveChild(item?.children) ? 'bg-muted text-foreground' : 'text-muted-foreground'
                    }`}>
                      <Icon name={item?.icon} size={18} className="flex-shrink-0" />
                      {!isCollapsed && (
                        <span className="ml-3 text-sm font-medium">{item?.label}</span>
                      )}
                    </div>
                    {!isCollapsed && (
                      <div className="ml-6 space-y-1">
                        {item?.children?.map((child, childIndex) => (
                          <button
                            key={childIndex}
                            onClick={() => handleNavigation(child?.path)}
                            className={`flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors ${
                              isPathActive(child?.path)
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                            }`}
                            title={isCollapsed ? child?.description : ''}
                          >
                            <Icon name={child?.icon} size={16} className="flex-shrink-0" />
                            <span className="ml-3">{child?.label}</span>
                            {isPathActive(child?.path) && (
                              <div className="ml-auto">
                                <div className="w-1 h-4 bg-primary-foreground rounded-full" />
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => handleNavigation(item?.path)}
                    className={`flex items-center w-full px-3 py-2 text-sm rounded-md transition-colors ${
                      isPathActive(item?.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                    title={isCollapsed ? item?.description : ''}
                  >
                    <Icon name={item?.icon} size={18} className="flex-shrink-0" />
                    {!isCollapsed && (
                      <span className="ml-3">{item?.label}</span>
                    )}
                    {isPathActive(item?.path) && !isCollapsed && (
                      <div className="ml-auto">
                        <div className="w-1 h-4 bg-primary-foreground rounded-full" />
                      </div>
                    )}
                  </button>
                )}
              </div>
            ))}
          </nav>

          {/* Quick Actions Panel */}
          {!isCollapsed && (
            <div className="p-4 border-t border-border">
              <div className="space-y-2">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions Rapides
                </h3>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Play"
                    iconSize={14}
                    className="flex-1 text-xs"
                  >
                    Démarrer
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Pause"
                    iconSize={14}
                    className="flex-1 text-xs"
                  >
                    Pause
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
      {/* Overlay for mobile */}
      {isCampaignSelectorOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-150 lg:hidden"
          onClick={() => setIsCampaignSelectorOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;