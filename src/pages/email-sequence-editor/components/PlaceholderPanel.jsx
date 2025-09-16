import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const PlaceholderPanel = ({ 
  onInsertPlaceholder, 
  customFields = [],
  onAddCustomField,
  className = "" 
}) => {
  const [newFieldName, setNewFieldName] = useState('');
  const [isAddingField, setIsAddingField] = useState(false);

  const defaultPlaceholders = [
    {
      name: 'name',
      label: 'Nom',
      description: 'Nom complet du contact',
      icon: 'User',
      category: 'Contact'
    },
    {
      name: 'firstname',
      label: 'Prénom',
      description: 'Prénom du contact',
      icon: 'User',
      category: 'Contact'
    },
    {
      name: 'lastname',
      label: 'Nom de famille',
      description: 'Nom de famille du contact',
      icon: 'User',
      category: 'Contact'
    },
    {
      name: 'email',
      label: 'Email',
      description: 'Adresse email du contact',
      icon: 'Mail',
      category: 'Contact'
    },
    {
      name: 'company',
      label: 'Entreprise',
      description: 'Nom de l\'entreprise',
      icon: 'Building',
      category: 'Entreprise'
    },
    {
      name: 'position',
      label: 'Poste',
      description: 'Poste occupé',
      icon: 'Briefcase',
      category: 'Entreprise'
    },
    {
      name: 'phone',
      label: 'Téléphone',
      description: 'Numéro de téléphone',
      icon: 'Phone',
      category: 'Contact'
    },
    {
      name: 'website',
      label: 'Site web',
      description: 'Site web de l\'entreprise',
      icon: 'Globe',
      category: 'Entreprise'
    }
  ];

  const handleInsertPlaceholder = (placeholder) => {
    onInsertPlaceholder(`{${placeholder?.name}}`);
  };

  const handleAddCustomField = () => {
    if (newFieldName?.trim()) {
      const fieldName = newFieldName?.trim()?.toLowerCase()?.replace(/\s+/g, '_');
      onAddCustomField({
        name: fieldName,
        label: newFieldName?.trim(),
        description: `Champ personnalisé: ${newFieldName?.trim()}`,
        icon: 'Tag',
        category: 'Personnalisé'
      });
      setNewFieldName('');
      setIsAddingField(false);
    }
  };

  const allPlaceholders = [...defaultPlaceholders, ...customFields];
  const groupedPlaceholders = allPlaceholders?.reduce((groups, placeholder) => {
    const category = placeholder?.category || 'Autre';
    if (!groups?.[category]) {
      groups[category] = [];
    }
    groups?.[category]?.push(placeholder);
    return groups;
  }, {});

  return (
    <div className={`w-80 bg-card border-l border-border h-full flex flex-col ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground">Variables</h3>
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconSize={16}
            onClick={() => setIsAddingField(true)}
            className="text-xs"
          >
            Ajouter
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Cliquez pour insérer des variables dynamiques
        </p>
      </div>
      {/* Add Custom Field */}
      {isAddingField && (
        <div className="p-4 border-b border-border bg-muted/20">
          <div className="space-y-3">
            <Input
              label="Nom du champ"
              placeholder="Ex: secteur_activite"
              value={newFieldName}
              onChange={(e) => setNewFieldName(e?.target?.value)}
              className="text-sm"
            />
            <div className="flex space-x-2">
              <Button
                variant="default"
                size="sm"
                onClick={handleAddCustomField}
                disabled={!newFieldName?.trim()}
                className="flex-1"
              >
                Ajouter
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setIsAddingField(false);
                  setNewFieldName('');
                }}
                className="flex-1"
              >
                Annuler
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Placeholder Groups */}
      <div className="flex-1 overflow-y-auto">
        {Object.entries(groupedPlaceholders)?.map(([category, placeholders]) => (
          <div key={category} className="border-b border-border last:border-b-0">
            <div className="p-3 bg-muted/10">
              <h4 className="text-sm font-medium text-foreground">{category}</h4>
            </div>
            <div className="p-2 space-y-1">
              {placeholders?.map((placeholder) => (
                <button
                  key={placeholder?.name}
                  onClick={() => handleInsertPlaceholder(placeholder)}
                  className="w-full p-3 text-left rounded-md hover:bg-muted/50 transition-colors group"
                >
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon 
                        name={placeholder?.icon} 
                        size={16} 
                        className="text-primary" 
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-foreground">
                          {placeholder?.label}
                        </span>
                        <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
                          {`{${placeholder?.name}}`}
                        </code>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                        {placeholder?.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {/* Usage Tips */}
      <div className="p-4 border-t border-border bg-muted/20">
        <div className="space-y-2">
          <h4 className="text-xs font-medium text-foreground">Conseils d'utilisation</h4>
          <div className="space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Icon name="Info" size={12} />
              <span>Les variables sont remplacées automatiquement</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="AlertCircle" size={12} />
              <span>Vérifiez la disponibilité des données</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Zap" size={12} />
              <span>Utilisez la prévisualisation pour tester</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderPanel;