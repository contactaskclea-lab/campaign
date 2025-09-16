import React from 'react';
import Icon from '../../../components/AppIcon';

const PlaceholderValidationPanel = ({ selectedProspect, emailContent }) => {
  const validatePlaceholders = () => {
    if (!selectedProspect || !emailContent) return [];

    const placeholderRegex = /\{(\w+)\}/g;
    const placeholders = [];
    let match;

    // Extract all placeholders from subject and content
    const fullContent = `${emailContent?.subject || ''} ${emailContent?.content || ''}`;
    
    while ((match = placeholderRegex?.exec(fullContent)) !== null) {
      const placeholder = match?.[1];
      if (!placeholders?.includes(placeholder)) {
        placeholders?.push(placeholder);
      }
    }

    // Validate each placeholder
    const validationResults = placeholders?.map(placeholder => {
      const value = selectedProspect?.[placeholder];
      const isEmpty = !value || value?.toString()?.trim() === '';
      
      return {
        placeholder,
        value: value || '',
        isEmpty,
        status: isEmpty ? 'error' : 'success',
        message: isEmpty ? `Valeur manquante pour {${placeholder}}` : `Valeur valide: ${value}`
      };
    });

    return validationResults;
  };

  const validationResults = validatePlaceholders();
  const hasErrors = validationResults?.some(result => result?.status === 'error');
  const errorCount = validationResults?.filter(result => result?.status === 'error')?.length;
  const successCount = validationResults?.filter(result => result?.status === 'success')?.length;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <Icon name="CheckCircle" size={16} className="text-success" />;
      case 'error':
        return <Icon name="XCircle" size={16} className="text-destructive" />;
      default:
        return <Icon name="AlertCircle" size={16} className="text-warning" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'success':
        return 'bg-success/10 text-success border-success/20';
      case 'error':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-warning/10 text-warning border-warning/20';
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon name="CheckSquare" size={20} className="text-primary" />
            <h3 className="text-lg font-semibold text-foreground">
              Validation des Variables
            </h3>
          </div>
          <div className="flex items-center gap-4">
            {successCount > 0 && (
              <div className="flex items-center gap-1 text-sm text-success">
                <Icon name="CheckCircle" size={14} />
                <span>{successCount} valide{successCount > 1 ? 's' : ''}</span>
              </div>
            )}
            {errorCount > 0 && (
              <div className="flex items-center gap-1 text-sm text-destructive">
                <Icon name="XCircle" size={14} />
                <span>{errorCount} erreur{errorCount > 1 ? 's' : ''}</span>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Content */}
      <div className="p-4">
        {!selectedProspect ? (
          <div className="text-center py-8">
            <Icon name="UserX" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              Sélectionnez un prospect pour valider les variables
            </p>
          </div>
        ) : validationResults?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
            <p className="text-foreground font-medium">Aucune variable détectée</p>
            <p className="text-muted-foreground text-sm">
              Votre email ne contient pas de variables à substituer
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Summary */}
            <div className={`p-3 rounded-md border ${
              hasErrors 
                ? 'bg-destructive/5 border-destructive/20' :'bg-success/5 border-success/20'
            }`}>
              <div className="flex items-center gap-2">
                {hasErrors ? (
                  <Icon name="AlertTriangle" size={16} className="text-destructive" />
                ) : (
                  <Icon name="CheckCircle" size={16} className="text-success" />
                )}
                <span className={`text-sm font-medium ${
                  hasErrors ? 'text-destructive' : 'text-success'
                }`}>
                  {hasErrors 
                    ? `${errorCount} variable${errorCount > 1 ? 's' : ''} manquante${errorCount > 1 ? 's' : ''} détectée${errorCount > 1 ? 's' : ''}`
                    : 'Toutes les variables sont valides'
                  }
                </span>
              </div>
            </div>

            {/* Validation Results */}
            <div className="space-y-2">
              {validationResults?.map((result, index) => (
                <div
                  key={index}
                  className={`p-3 rounded-md border ${getStatusBadge(result?.status)}`}
                >
                  <div className="flex items-start gap-3">
                    {getStatusIcon(result?.status)}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <code className="text-sm font-mono bg-background/50 px-2 py-1 rounded">
                          {`{${result?.placeholder}}`}
                        </code>
                        <span className="text-sm text-muted-foreground">→</span>
                        <span className="text-sm font-medium truncate">
                          {result?.value || '[Vide]'}
                        </span>
                      </div>
                      <p className="text-xs mt-1 opacity-80">
                        {result?.message}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Suggestions */}
            {hasErrors && (
              <div className="mt-4 p-3 bg-muted/30 rounded-md">
                <div className="flex items-start gap-2">
                  <Icon name="Lightbulb" size={16} className="text-warning mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">Suggestions:</p>
                    <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                      <li>• Vérifiez les données dans votre Google Sheets</li>
                      <li>• Assurez-vous que les colonnes correspondent aux variables</li>
                      <li>• Modifiez le template pour utiliser des variables existantes</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PlaceholderValidationPanel;