import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SettingsHeader = ({ 
  campaignName, 
  campaignStatus, 
  onSave, 
  onCancel, 
  isSaving, 
  hasUnsavedChanges 
}) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success';
      case 'paused':
        return 'text-warning';
      case 'draft':
        return 'text-muted-foreground';
      case 'completed':
        return 'text-accent';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'paused':
        return 'En Pause';
      case 'draft':
        return 'Brouillon';
      case 'completed':
        return 'Terminée';
      default:
        return 'Inconnu';
    }
  };

  return (
    <div className="bg-card border-b border-border">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Campaign Info */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="Settings" size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                Paramètres de Campagne
              </h1>
              <div className="flex items-center space-x-3 mt-1">
                <span className="text-sm text-muted-foreground">
                  {campaignName || 'Nouvelle Campagne'}
                </span>
                <div className="flex items-center space-x-1">
                  <div className={`w-2 h-2 rounded-full ${
                    campaignStatus === 'active' ? 'bg-success' :
                    campaignStatus === 'paused' ? 'bg-warning' :
                    campaignStatus === 'completed'? 'bg-accent' : 'bg-muted-foreground'
                  }`} />
                  <span className={`text-xs font-medium ${getStatusColor(campaignStatus)}`}>
                    {getStatusLabel(campaignStatus)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {hasUnsavedChanges && (
              <div className="flex items-center space-x-2 text-warning">
                <Icon name="AlertCircle" size={16} />
                <span className="text-sm font-medium">Modifications non sauvegardées</span>
              </div>
            )}
            
            <Button
              variant="outline"
              onClick={onCancel}
              disabled={isSaving}
              iconName="X"
              iconPosition="left"
              iconSize={16}
            >
              Annuler
            </Button>
            
            <Button
              variant="default"
              onClick={onSave}
              loading={isSaving}
              iconName="Save"
              iconPosition="left"
              iconSize={16}
            >
              {isSaving ? 'Sauvegarde...' : 'Sauvegarder'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsHeader;