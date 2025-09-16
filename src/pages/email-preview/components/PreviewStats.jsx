import React from 'react';
import Icon from '../../../components/AppIcon';

const PreviewStats = ({ emailContent, selectedProspect }) => {
  const calculateStats = () => {
    if (!emailContent) return null;

    const subject = emailContent?.subject || '';
    const content = emailContent?.content || '';
    const fullText = `${subject} ${content}`?.replace(/<[^>]*>/g, ''); // Remove HTML tags
    
    const wordCount = fullText?.trim()?.split(/\s+/)?.filter(word => word?.length > 0)?.length;
    const charCount = fullText?.length;
    const charCountNoSpaces = fullText?.replace(/\s/g, '')?.length;
    const readingTime = Math.ceil(wordCount / 200); // Average reading speed
    
    // Count placeholders
    const placeholderCount = (fullText?.match(/\{(\w+)\}/g) || [])?.length;
    
    return {
      wordCount,
      charCount,
      charCountNoSpaces,
      readingTime,
      placeholderCount,
      subjectLength: subject?.length
    };
  };

  const stats = calculateStats();

  if (!stats) return null;

  const statItems = [
    {
      label: 'Mots',
      value: stats?.wordCount,
      icon: 'Type',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Caractères',
      value: stats?.charCount,
      icon: 'Hash',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Temps de lecture',
      value: `${stats?.readingTime} min`,
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      label: 'Variables',
      value: stats?.placeholderCount,
      icon: 'Braces',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10'
    }
  ];

  const getSubjectLengthStatus = () => {
    if (stats?.subjectLength < 30) return { status: 'short', color: 'text-warning', message: 'Sujet court' };
    if (stats?.subjectLength > 60) return { status: 'long', color: 'text-destructive', message: 'Sujet long' };
    return { status: 'optimal', color: 'text-success', message: 'Longueur optimale' };
  };

  const subjectStatus = getSubjectLengthStatus();

  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Icon name="BarChart3" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">
            Statistiques du Contenu
          </h3>
        </div>
      </div>
      {/* Stats Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {statItems?.map((item, index) => (
            <div key={index} className="text-center">
              <div className={`w-12 h-12 ${item?.bgColor} rounded-lg flex items-center justify-center mx-auto mb-2`}>
                <Icon name={item?.icon} size={20} className={item?.color} />
              </div>
              <div className="text-lg font-semibold text-foreground">{item?.value}</div>
              <div className="text-sm text-muted-foreground">{item?.label}</div>
            </div>
          ))}
        </div>

        {/* Subject Line Analysis */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Icon name="Mail" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Analyse du sujet</span>
          </div>
          
          <div className="bg-muted/20 rounded-md p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Longueur du sujet</span>
              <span className={`text-sm font-medium ${subjectStatus?.color}`}>
                {stats?.subjectLength} caractères - {subjectStatus?.message}
              </span>
            </div>
            
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  subjectStatus?.status === 'optimal' ? 'bg-success' :
                  subjectStatus?.status === 'short' ? 'bg-warning' : 'bg-destructive'
                }`}
                style={{ width: `${Math.min((stats?.subjectLength / 60) * 100, 100)}%` }}
              />
            </div>
            
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>0</span>
              <span>30 (optimal)</span>
              <span>60 (max)</span>
            </div>
          </div>
        </div>

        {/* Email Client Compatibility */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center gap-2">
            <Icon name="Smartphone" size={16} className="text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Compatibilité</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center gap-2 p-2 bg-success/10 rounded-md">
              <Icon name="CheckCircle" size={14} className="text-success" />
              <span className="text-sm text-success">Mobile</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-success/10 rounded-md">
              <Icon name="CheckCircle" size={14} className="text-success" />
              <span className="text-sm text-success">Desktop</span>
            </div>
            <div className="flex items-center gap-2 p-2 bg-success/10 rounded-md">
              <Icon name="CheckCircle" size={14} className="text-success" />
              <span className="text-sm text-success">Webmail</span>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        {(subjectStatus?.status !== 'optimal' || stats?.wordCount > 150) && (
          <div className="mt-6 p-3 bg-warning/10 border border-warning/20 rounded-md">
            <div className="flex items-start gap-2">
              <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
              <div>
                <p className="text-sm font-medium text-warning">Recommandations:</p>
                <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                  {subjectStatus?.status === 'short' && (
                    <li>• Allongez le sujet pour plus d'impact (30-60 caractères)</li>
                  )}
                  {subjectStatus?.status === 'long' && (
                    <li>• Raccourcissez le sujet pour éviter la troncature</li>
                  )}
                  {stats?.wordCount > 150 && (
                    <li>• Réduisez le contenu pour améliorer la lisibilité (&lt;150 mots)</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviewStats;