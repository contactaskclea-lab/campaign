import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const GeneralSettingsTab = ({ 
  formData, 
  onFormChange, 
  errors, 
  gmailAccounts 
}) => {
  const handleInputChange = (field, value) => {
    onFormChange(field, value);
  };

  const gmailOptions = gmailAccounts?.map(account => ({
    value: account?.email,
    label: `${account?.name} (${account?.email})`,
    description: account?.isDefault ? 'Compte par défaut' : ''
  }));

  return (
    <div className="space-y-6">
      {/* Campaign Identity Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Settings" size={18} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Identité de la Campagne</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Input
            label="Nom de la Campagne"
            type="text"
            placeholder="Ex: Campagne Prospection Q4"
            value={formData?.campaignName}
            onChange={(e) => handleInputChange('campaignName', e?.target?.value)}
            error={errors?.campaignName}
            required
            description="Nom unique pour identifier votre campagne"
          />
          
          <Input
            label="Nom de l'Expéditeur"
            type="text"
            placeholder="Ex: Marie Dubois"
            value={formData?.senderName}
            onChange={(e) => handleInputChange('senderName', e?.target?.value)}
            error={errors?.senderName}
            required
            description="Nom affiché dans les emails envoyés"
          />
        </div>

        <div className="mt-6">
          <Select
            label="Compte Gmail Expéditeur"
            placeholder="Sélectionner un compte Gmail"
            options={gmailOptions}
            value={formData?.senderEmail}
            onChange={(value) => handleInputChange('senderEmail', value)}
            error={errors?.senderEmail}
            required
            description="Compte Gmail utilisé pour envoyer les emails"
            searchable
          />
        </div>
      </div>
      {/* Campaign Description Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="FileText" size={18} className="text-accent" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Description de la Campagne</h3>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Description
            </label>
            <textarea
              className="w-full min-h-[120px] px-3 py-2 border border-border rounded-md bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-vertical"
              placeholder="Décrivez l'objectif et le contexte de cette campagne..."
              value={formData?.description}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
            />
            <p className="text-xs text-muted-foreground mt-1">
              Description optionnelle pour documenter votre campagne
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Input
              label="Secteur d'Activité"
              type="text"
              placeholder="Ex: SaaS, E-commerce, Consulting"
              value={formData?.industry}
              onChange={(e) => handleInputChange('industry', e?.target?.value)}
              description="Secteur ciblé par cette campagne"
            />
            
            <Input
              label="Objectif de Conversion"
              type="text"
              placeholder="Ex: Démonstration produit, Téléchargement"
              value={formData?.conversionGoal}
              onChange={(e) => handleInputChange('conversionGoal', e?.target?.value)}
              description="Action souhaitée des prospects"
            />
          </div>
        </div>
      </div>
      {/* Campaign Status Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Activity" size={18} className="text-warning" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Statut de la Campagne</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Select
            label="Statut Actuel"
            options={[
              { value: 'draft', label: 'Brouillon', description: 'En cours de configuration' },
              { value: 'active', label: 'Active', description: 'Campagne en cours d\'exécution' },
              { value: 'paused', label: 'En Pause', description: 'Temporairement arrêtée' },
              { value: 'completed', label: 'Terminée', description: 'Campagne achevée' }
            ]}
            value={formData?.status}
            onChange={(value) => handleInputChange('status', value)}
            description="État actuel de la campagne"
          />
          
          <Input
            label="Date de Début"
            type="date"
            value={formData?.startDate}
            onChange={(e) => handleInputChange('startDate', e?.target?.value)}
            description="Date de lancement prévue"
          />
          
          <Input
            label="Date de Fin"
            type="date"
            value={formData?.endDate}
            onChange={(e) => handleInputChange('endDate', e?.target?.value)}
            description="Date de fin prévue (optionnel)"
          />
        </div>
      </div>
    </div>
  );
};

export default GeneralSettingsTab;