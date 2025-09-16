import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const EmailPreview = ({ 
  subject, 
  content, 
  sampleData = [],
  className = "" 
}) => {
  const [selectedSample, setSelectedSample] = useState(0);
  const [previewMode, setPreviewMode] = useState('desktop'); // desktop, mobile

  const defaultSampleData = [
    {
      name: "Marie Dubois",
      firstname: "Marie",
      lastname: "Dubois",
      email: "marie.dubois@techcorp.fr",
      company: "TechCorp Solutions",
      position: "Directrice Marketing",
      phone: "+33 1 23 45 67 89",
      website: "www.techcorp-solutions.fr"
    },
    {
      name: "Pierre Martin",
      firstname: "Pierre",
      lastname: "Martin",
      email: "p.martin@innovate.com",
      company: "Innovate Digital",
      position: "CEO",
      phone: "+33 1 98 76 54 32",
      website: "www.innovate-digital.com"
    },
    {
      name: "Sophie Laurent",
      firstname: "Sophie",
      lastname: "Laurent",
      email: "sophie.laurent@startup.io",
      company: "StartupFlow",
      position: "Product Manager",
      phone: "+33 1 11 22 33 44",
      website: "www.startupflow.io"
    }
  ];

  const samples = sampleData?.length > 0 ? sampleData : defaultSampleData;
  const currentSample = samples?.[selectedSample] || samples?.[0];

  const replacePlaceholders = (text, data) => {
    if (!text || !data) return text;
    
    let result = text;
    Object.keys(data)?.forEach(key => {
      const placeholder = new RegExp(`{${key}}`, 'g');
      result = result?.replace(placeholder, data?.[key] || `{${key}}`);
    });
    return result;
  };

  const previewSubject = replacePlaceholders(subject, currentSample);
  const previewContent = replacePlaceholders(content, currentSample);

  const sampleOptions = samples?.map((sample, index) => ({
    value: index,
    label: sample?.name || `Contact ${index + 1}`,
    description: sample?.email
  }));

  return (
    <div className={`bg-card border-t border-border ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-foreground">Aperçu en temps réel</h3>
          <div className="flex items-center space-x-2">
            {/* Preview Mode Toggle */}
            <div className="flex items-center bg-muted rounded-md p-1">
              <Button
                variant={previewMode === 'desktop' ? 'default' : 'ghost'}
                size="sm"
                iconName="Monitor"
                iconSize={16}
                onClick={() => setPreviewMode('desktop')}
                className="w-8 h-8 p-0"
                title="Vue desktop"
              />
              <Button
                variant={previewMode === 'mobile' ? 'default' : 'ghost'}
                size="sm"
                iconName="Smartphone"
                iconSize={16}
                onClick={() => setPreviewMode('mobile')}
                className="w-8 h-8 p-0"
                title="Vue mobile"
              />
            </div>
          </div>
        </div>

        {/* Sample Data Selector */}
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <Select
              label="Données d'exemple"
              options={sampleOptions}
              value={selectedSample}
              onChange={setSelectedSample}
              className="text-sm"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            {samples?.length} contact{samples?.length > 1 ? 's' : ''} disponible{samples?.length > 1 ? 's' : ''}
          </div>
        </div>
      </div>
      {/* Preview Content */}
      <div className="p-4">
        <div className={`mx-auto bg-background border border-border rounded-lg shadow-sm ${
          previewMode === 'mobile' ? 'max-w-sm' : 'max-w-2xl'
        }`}>
          {/* Email Header */}
          <div className="p-4 border-b border-border bg-muted/20">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="Mail" size={16} color="var(--color-primary-foreground)" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-foreground">
                  Votre Campagne
                </div>
                <div className="text-xs text-muted-foreground">
                  campaign@votredomaine.com
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                {new Date()?.toLocaleDateString('fr-FR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </div>
            </div>

            {/* Subject Line */}
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground">Objet:</div>
              <div className="text-sm font-medium text-foreground">
                {previewSubject || 'Objet non défini'}
              </div>
            </div>

            {/* Recipient */}
            <div className="mt-3 pt-3 border-t border-border">
              <div className="text-xs text-muted-foreground mb-1">À:</div>
              <div className="text-sm text-foreground">
                {currentSample?.name} &lt;{currentSample?.email}&gt;
              </div>
            </div>
          </div>

          {/* Email Body */}
          <div className="p-4">
            {previewContent ? (
              <div 
                className="prose prose-sm max-w-none text-foreground"
                dangerouslySetInnerHTML={{ __html: previewContent }}
              />
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Icon name="FileText" size={48} className="mx-auto mb-4 opacity-50" />
                <p className="text-sm">Aucun contenu à prévisualiser</p>
                <p className="text-xs mt-1">Commencez à rédiger votre email</p>
              </div>
            )}
          </div>

          {/* Email Footer */}
          <div className="p-4 border-t border-border bg-muted/10">
            <div className="text-xs text-muted-foreground space-y-1">
              <div className="flex items-center space-x-2">
                <Icon name="Unlink" size={12} />
                <span>Lien de désabonnement inclus automatiquement</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Eye" size={12} />
                <span>Pixel de suivi intégré</span>
              </div>
            </div>
          </div>
        </div>

        {/* Preview Stats */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-lg font-semibold text-foreground">
              {previewSubject?.length || 0}
            </div>
            <div className="text-xs text-muted-foreground">Caractères objet</div>
          </div>
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-lg font-semibold text-foreground">
              {previewContent?.replace(/<[^>]*>/g, '')?.length || 0}
            </div>
            <div className="text-xs text-muted-foreground">Caractères contenu</div>
          </div>
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-lg font-semibold text-foreground">
              {(previewContent?.match(/{[^}]+}/g) || [])?.length}
            </div>
            <div className="text-xs text-muted-foreground">Variables utilisées</div>
          </div>
          <div className="text-center p-3 bg-muted/20 rounded-lg">
            <div className="text-lg font-semibold text-success">
              ✓
            </div>
            <div className="text-xs text-muted-foreground">Prêt à envoyer</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailPreview;