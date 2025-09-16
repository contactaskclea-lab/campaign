import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const EmailClientMockup = ({ emailData, selectedProspect }) => {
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

  const renderedSubject = substituteTemplate(emailData?.subject, selectedProspect);
  const renderedContent = substituteTemplate(emailData?.content, selectedProspect);

  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated overflow-hidden">
      {/* Email Client Header */}
      <div className="bg-muted/30 border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <div className="w-3 h-3 rounded-full bg-warning"></div>
              <div className="w-3 h-3 rounded-full bg-success"></div>
            </div>
            <span className="text-sm font-medium text-muted-foreground">
              Client Email - Aperçu
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Icon name="Shield" size={14} />
            <span>Aperçu sécurisé</span>
          </div>
        </div>
      </div>
      {/* Email Toolbar */}
      <div className="bg-background border-b border-border p-3">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" iconName="Reply" iconSize={14}>
            Répondre
          </Button>
          <Button variant="ghost" size="sm" iconName="Forward" iconSize={14}>
            Transférer
          </Button>
          <Button variant="ghost" size="sm" iconName="Archive" iconSize={14}>
            Archiver
          </Button>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="sm" iconName="Star" iconSize={14} />
            <Button variant="ghost" size="sm" iconName="MoreVertical" iconSize={14} />
          </div>
        </div>
      </div>
      {/* Email Header */}
      <div className="p-6 border-b border-border">
        <div className="space-y-4">
          {/* Subject */}
          <div>
            <h2 className="text-xl font-semibold text-foreground">
              {renderedSubject || 'Sujet de l\'email'}
            </h2>
          </div>

          {/* Sender Info */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={20} color="var(--color-primary-foreground)" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">
                    {emailData?.senderName || 'Expéditeur'}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    &lt;{emailData?.senderEmail || 'expediteur@example.com'}&gt;
                  </span>
                </div>
                <div className="text-sm text-muted-foreground">
                  à {selectedProspect?.email || 'prospect@example.com'}
                </div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {new Date()?.toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Email Content */}
      <div className="p-6">
        <div className="prose prose-sm max-w-none">
          {selectedProspect ? (
            <div 
              className="text-foreground leading-relaxed"
              dangerouslySetInnerHTML={{ __html: renderedContent }}
            />
          ) : (
            <div className="text-center py-12">
              <Icon name="Mail" size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                Sélectionnez un prospect pour voir l'aperçu de l'email
              </p>
            </div>
          )}
        </div>

        {/* Email Signature */}
        {selectedProspect && (
          <div className="mt-8 pt-4 border-t border-border">
            <div className="text-sm text-muted-foreground">
              <p className="font-medium">{emailData?.senderName || 'Votre nom'}</p>
              <p>{emailData?.senderTitle || 'Votre titre'}</p>
              <p>{emailData?.senderCompany || 'Votre entreprise'}</p>
              <div className="flex items-center gap-4 mt-2">
                <span>📧 {emailData?.senderEmail || 'votre@email.com'}</span>
                <span>📱 {emailData?.senderPhone || '+33 1 23 45 67 89'}</span>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Tracking Notice */}
      <div className="bg-muted/20 border-t border-border p-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Icon name="Eye" size={12} />
          <span>Cet email inclut un suivi d'ouverture et de clics</span>
        </div>
      </div>
    </div>
  );
};

export default EmailClientMockup;