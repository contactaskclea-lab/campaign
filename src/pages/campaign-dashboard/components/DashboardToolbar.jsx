import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const DashboardToolbar = ({ onCreateCampaign, onFilterChange, onThrottleChange, currentFilter, globalThrottle }) => {
  const [isThrottleModalOpen, setIsThrottleModalOpen] = useState(false);
  const [tempThrottle, setTempThrottle] = useState(globalThrottle);

  const filterOptions = [
    { value: 'all', label: 'Toutes les campagnes' },
    { value: 'active', label: 'Actives' },
    { value: 'paused', label: 'En pause' },
    { value: 'completed', label: 'Terminées' },
    { value: 'draft', label: 'Brouillons' }
  ];

  const handleThrottleSubmit = () => {
    onThrottleChange(tempThrottle);
    setIsThrottleModalOpen(false);
  };

  return (
    <>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-semibold text-foreground">
            Tableau de Bord
          </h1>
          <div className="status-indicator active" title="Système actif" />
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full sm:w-auto">
          <Select
            options={filterOptions}
            value={currentFilter}
            onChange={onFilterChange}
            placeholder="Filtrer les campagnes"
            className="w-full sm:w-48"
          />
          
          <Button
            variant="outline"
            iconName="Settings"
            iconPosition="left"
            iconSize={16}
            onClick={() => setIsThrottleModalOpen(true)}
            className="w-full sm:w-auto"
          >
            Limite: {globalThrottle}/jour
          </Button>
          
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            iconSize={16}
            onClick={onCreateCampaign}
            className="w-full sm:w-auto"
          >
            Nouvelle Campagne
          </Button>
        </div>
      </div>
      {/* Throttle Modal */}
      {isThrottleModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg shadow-modal w-full max-w-md animate-spring">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  Configuration Globale
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  iconSize={16}
                  onClick={() => setIsThrottleModalOpen(false)}
                />
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Limite d'envoi quotidienne
                </label>
                <div className="flex items-center space-x-3">
                  <input
                    type="number"
                    min="1"
                    max="2000"
                    value={tempThrottle}
                    onChange={(e) => setTempThrottle(parseInt(e?.target?.value) || 100)}
                    className="flex-1 px-3 py-2 bg-input border border-border rounded-md text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  <span className="text-sm text-muted-foreground">emails/jour</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Limite recommandée: 500 emails/jour pour éviter les restrictions Gmail
                </p>
              </div>
              
              <div className="bg-muted/30 p-4 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Icon name="Info" size={16} className="text-primary mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Fenêtre d'envoi
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Les emails sont envoyés uniquement en semaine, de 8h à 18h (heure locale)
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-border flex justify-end space-x-3">
              <Button
                variant="outline"
                onClick={() => setIsThrottleModalOpen(false)}
              >
                Annuler
              </Button>
              <Button
                variant="default"
                onClick={handleThrottleSubmit}
              >
                Sauvegarder
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DashboardToolbar;