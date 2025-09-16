import React from 'react';
import Icon from '../../../components/AppIcon';

const TabNavigation = ({ activeTab, onTabChange, hasErrors }) => {
  const tabs = [
    {
      id: 'general',
      label: 'Paramètres Généraux',
      icon: 'Settings',
      description: 'Identité et description de la campagne'
    },
    {
      id: 'schedule',
      label: 'Planification d\'Envoi',
      icon: 'Clock',
      description: 'Horaires et délais d\'envoi'
    },
    {
      id: 'advanced',
      label: 'Options Avancées',
      icon: 'Zap',
      description: 'Intégrations et fonctionnalités avancées'
    }
  ];

  const getTabErrors = (tabId) => {
    return hasErrors?.[tabId] || false;
  };

  return (
    <div className="bg-card border-b border-border">
      <div className="px-6">
        <nav className="flex space-x-8" aria-label="Tabs">
          {tabs?.map((tab) => {
            const isActive = activeTab === tab?.id;
            const hasTabErrors = getTabErrors(tab?.id);
            
            return (
              <button
                key={tab?.id}
                onClick={() => onTabChange(tab?.id)}
                className={`group relative py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  isActive
                    ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={tab?.icon} 
                    size={16} 
                    className={`${isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'}`} 
                  />
                  <span>{tab?.label}</span>
                  {hasTabErrors && (
                    <div className="w-2 h-2 bg-destructive rounded-full" />
                  )}
                </div>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-popover border border-border rounded-md shadow-floating text-xs text-popover-foreground opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                  {tab?.description}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border" />
                </div>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default TabNavigation;