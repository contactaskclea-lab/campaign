import React from 'react';
import Icon from '../../../components/AppIcon';

const ActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'email_sent':
        return { name: 'Send', color: 'text-primary' };
      case 'reply_received':
        return { name: 'MessageCircle', color: 'text-success' };
      case 'campaign_paused':
        return { name: 'Pause', color: 'text-warning' };
      case 'campaign_resumed':
        return { name: 'Play', color: 'text-success' };
      case 'error':
        return { name: 'AlertCircle', color: 'text-error' };
      case 'unsubscribe':
        return { name: 'UserMinus', color: 'text-muted-foreground' };
      default:
        return { name: 'Info', color: 'text-muted-foreground' };
    }
  };

  const getActivityTitle = (type) => {
    switch (type) {
      case 'email_sent':
        return 'Email envoyé';
      case 'reply_received':
        return 'Réponse reçue';
      case 'campaign_paused':
        return 'Campagne mise en pause';
      case 'campaign_resumed':
        return 'Campagne reprise';
      case 'error':
        return 'Erreur détectée';
      case 'unsubscribe':
        return 'Désabonnement';
      default:
        return 'Activité';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInMinutes = Math.floor((now - time) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'À l\'instant';
    if (diffInMinutes < 60) return `Il y a ${diffInMinutes}min`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `Il y a ${diffInHours}h`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `Il y a ${diffInDays}j`;
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-subtle">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-semibold text-foreground flex items-center">
          <Icon name="Activity" size={20} className="mr-2" />
          Activité Récente
        </h3>
      </div>
      <div className="p-6">
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {activities?.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="Clock" size={48} className="mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Aucune activité récente</p>
            </div>
          ) : (
            activities?.map((activity) => {
              const iconConfig = getActivityIcon(activity?.type);
              return (
                <div key={activity?.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/20 transition-colors">
                  <div className={`${iconConfig?.color} bg-muted/30 p-2 rounded-lg flex-shrink-0`}>
                    <Icon name={iconConfig?.name} size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">
                        {getActivityTitle(activity?.type)}
                      </p>
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(activity?.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      {activity?.description}
                    </p>
                    {activity?.campaignName && (
                      <p className="text-xs text-muted-foreground mt-1">
                        Campagne: {activity?.campaignName}
                      </p>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default ActivityFeed;