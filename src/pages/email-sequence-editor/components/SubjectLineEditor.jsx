import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const SubjectLineEditor = ({ 
  subject, 
  onSubjectChange, 
  onInsertPlaceholder,
  className = "" 
}) => {
  const [characterCount, setCharacterCount] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const maxRecommendedLength = 50;
  const maxLength = 78;

  useEffect(() => {
    setCharacterCount(subject?.length || 0);
  }, [subject]);

  const handleSubjectChange = (e) => {
    const newSubject = e?.target?.value;
    onSubjectChange(newSubject);
    setCharacterCount(newSubject?.length);
  };

  const insertPlaceholder = (placeholder) => {
    const currentSubject = subject || '';
    const newSubject = currentSubject + `{${placeholder}}`;
    onSubjectChange(newSubject);
    onInsertPlaceholder(`{${placeholder}}`);
  };

  const getCharacterCountColor = () => {
    if (characterCount > maxLength) return 'text-destructive';
    if (characterCount > maxRecommendedLength) return 'text-warning';
    return 'text-muted-foreground';
  };

  const getCharacterCountStatus = () => {
    if (characterCount > maxLength) return 'Trop long';
    if (characterCount > maxRecommendedLength) return 'Long';
    if (characterCount < 20) return 'Court';
    return 'Optimal';
  };

  const commonPlaceholders = [
    { name: 'name', label: 'Nom' },
    { name: 'firstname', label: 'Prénom' },
    { name: 'company', label: 'Entreprise' },
    { name: 'position', label: 'Poste' }
  ];

  const subjectSuggestions = [
    "Bonjour {firstname}, une question rapide",
    "À propos de {company} - Collaboration possible",
    "{firstname}, j'ai une idée pour {company}",
    "Partenariat {company} - 5 minutes ?",
    "Question rapide pour {firstname}",
    "{company} + Notre solution = Succès ?"
  ];

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Type" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Ligne d'objet</h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          iconName="Lightbulb"
          iconSize={16}
          onClick={() => setShowSuggestions(!showSuggestions)}
          className="text-muted-foreground hover:text-foreground"
        >
          Suggestions
        </Button>
      </div>
      {/* Subject Input */}
      <div className="space-y-3">
        <Input
          type="text"
          placeholder="Entrez l'objet de votre email..."
          value={subject || ''}
          onChange={handleSubjectChange}
          className="text-base"
        />

        {/* Character Count and Status */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <span className={getCharacterCountColor()}>
              {characterCount}/{maxLength} caractères
            </span>
            <span className={`px-2 py-1 rounded text-xs ${
              getCharacterCountStatus() === 'Optimal' ? 'bg-success/10 text-success' :
              getCharacterCountStatus() === 'Long' ? 'bg-warning/10 text-warning' :
              getCharacterCountStatus() === 'Trop long'? 'bg-destructive/10 text-destructive' : 'bg-muted/50 text-muted-foreground'
            }`}>
              {getCharacterCountStatus()}
            </span>
          </div>
          
          {/* Quick Placeholders */}
          <div className="flex items-center space-x-1">
            {commonPlaceholders?.map((placeholder) => (
              <Button
                key={placeholder?.name}
                variant="ghost"
                size="sm"
                onClick={() => insertPlaceholder(placeholder?.name)}
                className="text-xs px-2 py-1 h-auto"
                title={`Insérer {${placeholder?.name}}`}
              >
                {placeholder?.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-1">
          <div 
            className={`h-1 rounded-full transition-all duration-300 ${
              characterCount > maxLength ? 'bg-destructive' :
              characterCount > maxRecommendedLength ? 'bg-warning': 'bg-success'
            }`}
            style={{ 
              width: `${Math.min((characterCount / maxLength) * 100, 100)}%` 
            }}
          />
        </div>
      </div>
      {/* Suggestions Panel */}
      {showSuggestions && (
        <div className="mt-4 p-4 bg-muted/20 rounded-lg border border-border">
          <h4 className="text-sm font-medium text-foreground mb-3">
            Modèles d'objets suggérés
          </h4>
          <div className="space-y-2">
            {subjectSuggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => onSubjectChange(suggestion)}
                className="w-full text-left p-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
          
          <div className="mt-3 pt-3 border-t border-border">
            <div className="flex items-start space-x-2 text-xs text-muted-foreground">
              <Icon name="Info" size={12} className="mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium mb-1">Conseils pour un bon objet :</p>
                <ul className="space-y-1">
                  <li>• Gardez entre 20-50 caractères pour un taux d'ouverture optimal</li>
                  <li>• Personnalisez avec des variables comme {`{firstname}`} ou {`{company}`}</li>
                  <li>• Évitez les mots déclencheurs de spam (GRATUIT, URGENT, etc.)</li>
                  <li>• Posez une question ou créez de la curiosité</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectLineEditor;