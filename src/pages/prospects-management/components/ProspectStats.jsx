import React from 'react';
import Icon from '../../../components/AppIcon';

const ProspectStats = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Prospects',
      value: stats?.total,
      icon: 'Users',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Ont Répondu',
      value: stats?.replied,
      icon: 'MessageCircle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      title: 'En Cours',
      value: stats?.inProgress,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      title: 'Désabonnés',
      value: stats?.unsubscribed,
      icon: 'UserX',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10'
    }
  ];

  const getPercentage = (value, total) => {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {statCards?.map((stat, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{stat?.title}</p>
              <div className="flex items-baseline mt-2">
                <p className="text-2xl font-semibold text-foreground">{stat?.value}</p>
                <p className="ml-2 text-sm text-muted-foreground">
                  ({getPercentage(stat?.value, stats?.total)}%)
                </p>
              </div>
            </div>
            <div className={`${stat?.bgColor} ${stat?.color} p-3 rounded-lg`}>
              <Icon name={stat?.icon} size={24} />
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  stat?.color === 'text-primary' ? 'bg-primary' :
                  stat?.color === 'text-success' ? 'bg-success' :
                  stat?.color === 'text-warning'? 'bg-warning' : 'bg-destructive'
                }`}
                style={{ width: `${getPercentage(stat?.value, stats?.total)}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProspectStats;