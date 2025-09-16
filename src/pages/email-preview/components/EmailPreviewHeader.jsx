import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmailPreviewHeader = ({ 
  selectedProspect, 
  prospects, 
  onProspectChange, 
  onSendTest, 
  onBackToEditor,
  isLoading 
}) => {
  return (
    <div className="bg-card border-b border-border p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Title and Navigation */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            iconName="ArrowLeft"
            iconPosition="left"
            onClick={onBackToEditor}
            className="text-muted-foreground hover:text-foreground"
          >
            Retour à l'Éditeur
          </Button>
          <div className="h-6 w-px bg-border" />
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Aperçu Email</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Prévisualisez votre email avec les données réelles des prospects
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            iconName="Send"
            iconPosition="left"
            onClick={onSendTest}
            disabled={!selectedProspect || isLoading}
            loading={isLoading}
          >
            Envoyer Test
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="Play"
            iconPosition="left"
            className="bg-success hover:bg-success/90"
          >
            Activer Campagne
          </Button>
        </div>
      </div>
      {/* Prospect Selector */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex items-center gap-2">
          <Icon name="User" size={16} className="text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">Prospect sélectionné:</span>
        </div>
        <div className="flex-1 max-w-md">
          <select
            value={selectedProspect?.id || ''}
            onChange={(e) => {
              const prospect = prospects?.find(p => p?.id === parseInt(e?.target?.value));
              onProspectChange(prospect);
            }}
            className="w-full px-3 py-2 bg-input border border-border rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            <option value="">Sélectionner un prospect...</option>
            {prospects?.map((prospect) => (
              <option key={prospect?.id} value={prospect?.id}>
                {prospect?.name} - {prospect?.company}
              </option>
            ))}
          </select>
        </div>
        {selectedProspect && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="Mail" size={14} />
            <span>{selectedProspect?.email}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailPreviewHeader;