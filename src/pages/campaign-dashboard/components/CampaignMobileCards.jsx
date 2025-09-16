import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CampaignMobileCards = ({ campaigns, onCampaignAction, onNavigate }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success bg-success/10 border-success/20';
      case 'paused':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'completed':
        return 'text-muted-foreground bg-muted/10 border-muted/20';
      case 'draft':
        return 'text-secondary bg-secondary/10 border-secondary/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-muted/20';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Actif';
      case 'paused':
        return 'En Pause';
      case 'completed':
        return 'Terminé';
      case 'draft':
        return 'Brouillon';
      default:
        return 'Inconnu';
    }
  };

  const formatDate = (date) => {
    return new Date(date)?.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-4 lg:hidden">
      {campaigns?.map((campaign) => (
        <div key={campaign?.id} className="bg-card border border-border rounded-lg shadow-subtle p-4">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3 flex-1">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name="Mail" size={20} className="text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-medium text-foreground truncate">{campaign?.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {campaign?.prospects} prospects
                </p>
              </div>
            </div>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(campaign?.status)}`}>
              {getStatusText(campaign?.status)}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 bg-muted/20 rounded-lg">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <Icon name="Clock" size={16} className="text-warning" />
                <span className="text-sm font-medium text-foreground">
                  {campaign?.pendingSends}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">En attente</p>
            </div>
            <div className="text-center p-3 bg-muted/20 rounded-lg">
              <div className="flex items-center justify-center space-x-1 mb-1">
                <Icon name="MessageCircle" size={16} className="text-success" />
                <span className="text-sm font-medium text-foreground">
                  {campaign?.recentResponses}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Réponses</p>
            </div>
          </div>

          {campaign?.nextSend && (
            <div className="mb-4 p-3 bg-muted/10 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Calendar" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Prochain envoi: {formatDate(campaign?.nextSend)}
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                iconName={campaign?.status === 'active' ? 'Pause' : 'Play'}
                iconSize={16}
                onClick={() => onCampaignAction(campaign?.id, campaign?.status === 'active' ? 'pause' : 'resume')}
                className="text-muted-foreground hover:text-foreground"
              />
              <Button
                variant="ghost"
                size="sm"
                iconName="Settings"
                iconSize={16}
                onClick={() => onNavigate('/campaign-settings', { campaignId: campaign?.id })}
                className="text-muted-foreground hover:text-foreground"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                iconName="Eye"
                iconSize={16}
                onClick={() => onNavigate('/email-preview', { campaignId: campaign?.id })}
                className="text-muted-foreground hover:text-foreground"
              />
              <Button
                variant="ghost"
                size="sm"
                iconName="Users"
                iconSize={16}
                onClick={() => onNavigate('/prospects-management', { campaignId: campaign?.id })}
                className="text-muted-foreground hover:text-foreground"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CampaignMobileCards;