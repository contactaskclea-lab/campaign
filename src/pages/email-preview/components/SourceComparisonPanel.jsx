import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SourceComparisonPanel = ({ emailContent, selectedProspect }) => {
  const [activeTab, setActiveTab] = useState('source');

  const substituteTemplate = (template, prospect) => {
    if (!template || !prospect) return template || '';
    
    let substituted = template;
    substituted = substituted?.replace(/\{name\}/g, prospect?.name || '[Nom manquant]');
    substituted = substituted?.replace(/\{company\}/g, prospect?.company || '[Entreprise manquante]');
    substituted = substituted?.replace(/\{email\}/g, prospect?.email || '[Email manquant]');
    substituted = substituted?.replace(/\{position\}/g, prospect?.position || '[Poste manquant]');
    substituted = substituted?.replace(/\{phone\}/g, prospect?.phone || '[Téléphone manquant]');
    substituted = substituted?.replace(/\{website\}/g, prospect?.website || '[Site web manquant]');
    
    return substituted;
  };

  const sourceContent = `Sujet: ${emailContent?.subject || ''}\n\n${emailContent?.content || ''}`;
  const renderedContent = selectedProspect 
    ? `Sujet: ${substituteTemplate(emailContent?.subject, selectedProspect)}\n\n${substituteTemplate(emailContent?.content, selectedProspect)}`
    : 'Sélectionnez un prospect pour voir le rendu...';

  const tabs = [
    {
      id: 'source',
      label: 'Template Source',
      icon: 'Code',
      content: sourceContent
    },
    {
      id: 'rendered',
      label: 'Rendu Final',
      icon: 'Eye',
      content: renderedContent
    }
  ];

  const copyToClipboard = (content) => {
    navigator.clipboard?.writeText(content)?.then(() => {
      // Could add a toast notification here
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="GitCompare" size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-foreground">
              Comparaison Source/Rendu
            </h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="Copy"
            iconPosition="left"
            onClick={() => copyToClipboard(tabs?.find(tab => tab?.id === activeTab)?.content || '')}
            className="text-muted-foreground hover:text-foreground"
          >
            Copier
          </Button>
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab?.id
                  ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/30'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              {tab?.label}
            </button>
          ))}
        </div>
      </div>
      {/* Content */}
      <div className="p-4">
        <div className="relative">
          <pre className="bg-muted/30 rounded-md p-4 text-sm font-mono overflow-x-auto whitespace-pre-wrap min-h-[200px] text-foreground">
            {tabs?.find(tab => tab?.id === activeTab)?.content || ''}
          </pre>
          
          {/* Overlay for empty state */}
          {!selectedProspect && activeTab === 'rendered' && (
            <div className="absolute inset-0 bg-muted/50 rounded-md flex items-center justify-center">
              <div className="text-center">
                <Icon name="UserX" size={32} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground text-sm">
                  Sélectionnez un prospect pour voir le rendu
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Placeholder Highlighting */}
        {activeTab === 'source' && (
          <div className="mt-4 p-3 bg-muted/20 rounded-md">
            <div className="flex items-start gap-2">
              <Icon name="Info" size={16} className="text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Variables détectées:</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {(sourceContent?.match(/\{(\w+)\}/g) || [])?.map((placeholder, index) => (
                    <code
                      key={index}
                      className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20"
                    >
                      {placeholder}
                    </code>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Character Count */}
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {tabs?.find(tab => tab?.id === activeTab)?.content?.length || 0} caractères
          </span>
          <span>
            {tabs?.find(tab => tab?.id === activeTab)?.content?.split('\n')?.length || 0} lignes
          </span>
        </div>
      </div>
    </div>
  );
};

export default SourceComparisonPanel;