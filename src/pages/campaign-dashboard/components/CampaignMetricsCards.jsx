import React from 'react';
import Icon from '../../../components/AppIcon';

const CampaignMetricsCards = ({ metrics }) => {
  const metricCards = [
    {
      title: 'Emails en Attente',
      value: metrics?.pendingEmails,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20'
    },
    {
      title: 'Limite Quotidienne',
      value: `${metrics?.dailySent}/${metrics?.dailyLimit}`,
      icon: 'Send',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20'
    },
    {
      title: 'Réponses Récentes',
      value: metrics?.recentReplies,
      icon: 'MessageCircle',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20'
    },
    {
      title: 'Campagnes Actives',
      value: metrics?.activeCampaigns,
      icon: 'Activity',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {metricCards?.map((card, index) => (
        <div
          key={index}
          className={`bg-card border ${card?.borderColor} rounded-lg p-6 shadow-subtle hover:shadow-elevated transition-all duration-300`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-1">
                {card?.title}
              </p>
              <p className="text-2xl font-semibold text-foreground">
                {card?.value}
              </p>
            </div>
            <div className={`${card?.bgColor} ${card?.color} p-3 rounded-lg`}>
              <Icon name={card?.icon} size={24} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CampaignMetricsCards;