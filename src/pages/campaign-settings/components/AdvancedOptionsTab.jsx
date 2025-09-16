import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const AdvancedOptionsTab = ({ 
  formData, 
  onFormChange, 
  errors, 
  availableSheets 
}) => {
  const handleInputChange = (field, value) => {
    onFormChange(field, value);
  };

  const handleCheckboxChange = (field, checked) => {
    onFormChange(field, checked);
  };

  const sheetOptions = availableSheets?.map(sheet => ({
    value: sheet?.id,
    label: sheet?.name,
    description: `${sheet?.rowCount} lignes • Dernière modification: ${sheet?.lastModified}`
  }));

  const trackingOptions = [
    { value: 'full', label: 'Suivi Complet', description: 'Ouvertures, clics et réponses' },
    { value: 'basic', label: 'Suivi Basique', description: 'Réponses uniquement' },
    { value: 'none', label: 'Aucun Suivi', description: 'Pas de tracking' }
  ];

  const unsubscribeOptions = [
    { value: 'standard', label: 'Page Standard', description: 'Page de désabonnement par défaut' },
    { value: 'custom', label: 'Page Personnalisée', description: 'Page avec votre branding' },
    { value: 'redirect', label: 'Redirection', description: 'Rediriger vers votre site' }
  ];

  return (
    <div className="space-y-6">
      {/* Google Sheets Integration */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Sheet" size={18} className="text-success" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Intégration Google Sheets</h3>
        </div>
        
        <div className="space-y-6">
          <Select
            label="Feuille de Calcul Source"
            placeholder="Sélectionner une feuille Google Sheets"
            options={sheetOptions}
            value={formData?.googleSheets?.selectedSheet}
            onChange={(value) => handleInputChange('googleSheets', { ...formData?.googleSheets, selectedSheet: value })}
            error={errors?.selectedSheet}
            required
            description="Feuille contenant les données des prospects"
            searchable
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Input
              label="Onglet des Prospects"
              type="text"
              placeholder="Ex: Prospects_Q4"
              value={formData?.googleSheets?.prospectTab}
              onChange={(e) => handleInputChange('googleSheets', { ...formData?.googleSheets, prospectTab: e?.target?.value })}
              description="Nom de l'onglet contenant les prospects"
            />
            
            <Input
              label="Ligne d'En-tête"
              type="number"
              min="1"
              placeholder="1"
              value={formData?.googleSheets?.headerRow}
              onChange={(e) => handleInputChange('googleSheets', { ...formData?.googleSheets, headerRow: parseInt(e?.target?.value) || 1 })}
              description="Numéro de ligne contenant les en-têtes"
            />
          </div>

          <div className="space-y-4">
            <Checkbox
              label="Synchronisation Automatique"
              description="Synchroniser automatiquement les données avec Google Sheets"
              checked={formData?.googleSheets?.autoSync}
              onChange={(e) => handleCheckboxChange('googleSheets', { ...formData?.googleSheets, autoSync: e?.target?.checked })}
            />
            
            <Checkbox
              label="Créer des Colonnes Automatiquement"
              description="Ajouter automatiquement les colonnes manquantes pour le tracking"
              checked={formData?.googleSheets?.autoCreateColumns}
              onChange={(e) => handleCheckboxChange('googleSheets', { ...formData?.googleSheets, autoCreateColumns: e?.target?.checked })}
            />
          </div>
        </div>
      </div>
      {/* Email Tracking */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Eye" size={18} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Suivi des Emails</h3>
        </div>
        
        <div className="space-y-6">
          <Select
            label="Niveau de Suivi"
            options={trackingOptions}
            value={formData?.tracking?.level}
            onChange={(value) => handleInputChange('tracking', { ...formData?.tracking, level: value })}
            description="Définir le niveau de tracking des emails"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Checkbox
              label="Pixel de Suivi d'Ouverture"
              description="Insérer un pixel invisible pour tracker les ouvertures"
              checked={formData?.tracking?.openTracking}
              onChange={(e) => handleCheckboxChange('tracking', { ...formData?.tracking, openTracking: e?.target?.checked })}
            />
            
            <Checkbox
              label="Suivi des Clics"
              description="Rediriger les liens via un service de tracking"
              checked={formData?.tracking?.clickTracking}
              onChange={(e) => handleCheckboxChange('tracking', { ...formData?.tracking, clickTracking: e?.target?.checked })}
            />
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
              <div className="text-sm text-muted-foreground">
                <p className="font-medium mb-1">Conformité RGPD :</p>
                <p className="text-xs">Le suivi des emails respecte les réglementations européennes sur la protection des données.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Unsubscribe Management */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="UserX" size={18} className="text-warning" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Gestion des Désabonnements</h3>
        </div>
        
        <div className="space-y-6">
          <Select
            label="Type de Page de Désabonnement"
            options={unsubscribeOptions}
            value={formData?.unsubscribe?.pageType}
            onChange={(value) => handleInputChange('unsubscribe', { ...formData?.unsubscribe, pageType: value })}
            description="Choisir le type de page de désabonnement"
          />

          {formData?.unsubscribe?.pageType === 'custom' && (
            <div className="space-y-4">
              <Input
                label="Titre de la Page"
                type="text"
                placeholder="Ex: Désabonnement - [Nom de l'entreprise]"
                value={formData?.unsubscribe?.customTitle}
                onChange={(e) => handleInputChange('unsubscribe', { ...formData?.unsubscribe, customTitle: e?.target?.value })}
                description="Titre affiché sur la page de désabonnement"
              />
              
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Message de Confirmation
                </label>
                <textarea
                  className="w-full min-h-[100px] px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
                  placeholder="Message affiché après le désabonnement..."
                  value={formData?.unsubscribe?.confirmationMessage}
                  onChange={(e) => handleInputChange('unsubscribe', { ...formData?.unsubscribe, confirmationMessage: e?.target?.value })}
                />
              </div>
            </div>
          )}

          {formData?.unsubscribe?.pageType === 'redirect' && (
            <Input
              label="URL de Redirection"
              type="url"
              placeholder="https://votre-site.com/desabonnement"
              value={formData?.unsubscribe?.redirectUrl}
              onChange={(e) => handleInputChange('unsubscribe', { ...formData?.unsubscribe, redirectUrl: e?.target?.value })}
              description="URL vers laquelle rediriger après désabonnement"
            />
          )}

          <div className="space-y-4">
            <Checkbox
              label="Confirmation par Email"
              description="Envoyer un email de confirmation après désabonnement"
              checked={formData?.unsubscribe?.sendConfirmation}
              onChange={(e) => handleCheckboxChange('unsubscribe', { ...formData?.unsubscribe, sendConfirmation: e?.target?.checked })}
            />
            
            <Checkbox
              label="Mise à Jour Automatique Google Sheets"
              description="Marquer automatiquement les désabonnés dans la feuille"
              checked={formData?.unsubscribe?.updateSheets}
              onChange={(e) => handleCheckboxChange('unsubscribe', { ...formData?.unsubscribe, updateSheets: e?.target?.checked })}
            />
          </div>
        </div>
      </div>
      {/* Advanced Features */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Zap" size={18} className="text-accent" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Fonctionnalités Avancées</h3>
        </div>
        
        <div className="space-y-4">
          <Checkbox
            label="Détection de Réponses Automatiques"
            description="Arrêter la séquence si une réponse automatique est détectée"
            checked={formData?.advanced?.autoReplyDetection}
            onChange={(e) => handleCheckboxChange('advanced', { ...formData?.advanced, autoReplyDetection: e?.target?.checked })}
          />
          
          <Checkbox
            label="Validation des Adresses Email"
            description="Vérifier la validité des adresses avant envoi"
            checked={formData?.advanced?.emailValidation}
            onChange={(e) => handleCheckboxChange('advanced', { ...formData?.advanced, emailValidation: e?.target?.checked })}
          />
          
          <Checkbox
            label="Gestion des Bounces"
            description="Traiter automatiquement les emails rejetés"
            checked={formData?.advanced?.bounceHandling}
            onChange={(e) => handleCheckboxChange('advanced', { ...formData?.advanced, bounceHandling: e?.target?.checked })}
          />
          
          <Checkbox
            label="Logs Détaillés"
            description="Enregistrer tous les événements de la campagne"
            checked={formData?.advanced?.detailedLogging}
            onChange={(e) => handleCheckboxChange('advanced', { ...formData?.advanced, detailedLogging: e?.target?.checked })}
          />
        </div>
      </div>
    </div>
  );
};

export default AdvancedOptionsTab;