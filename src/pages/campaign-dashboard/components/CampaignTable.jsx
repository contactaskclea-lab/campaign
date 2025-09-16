import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CampaignTable = ({ campaigns, onCampaignAction, onNavigate }) => {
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
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30 border-b border-border">
            <tr>
              <th className="text-left py-4 px-6 text-sm font-medium text-foreground">
                Campagne
              </th>
              <th className="text-left py-4 px-6 text-sm font-medium text-foreground">
                Statut
              </th>
              <th className="text-left py-4 px-6 text-sm font-medium text-foreground">
                En Attente
              </th>
              <th className="text-left py-4 px-6 text-sm font-medium text-foreground">
                Réponses
              </th>
              <th className="text-left py-4 px-6 text-sm font-medium text-foreground">
                Prochain Envoi
              </th>
              <th className="text-right py-4 px-6 text-sm font-medium text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {campaigns?.map((campaign) => (
              <tr key={campaign?.id} className="hover:bg-muted/20 transition-colors">
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name="Mail" size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{campaign?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {campaign?.prospects} prospects
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(campaign?.status)}`}>
                    {getStatusText(campaign?.status)}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">
                      {campaign?.pendingSends}
                    </span>
                    {campaign?.pendingSends > 0 && (
                      <div className="status-indicator pending" />
                    )}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-foreground">
                      {campaign?.recentResponses}
                    </span>
                    {campaign?.recentResponses > 0 && (
                      <Icon name="MessageCircle" size={16} className="text-success" />
                    )}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="text-sm text-muted-foreground">
                    {campaign?.nextSend ? formatDate(campaign?.nextSend) : 'Aucun'}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-end space-x-2">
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CampaignTable;