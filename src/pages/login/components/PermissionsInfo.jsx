import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const PermissionsInfo = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const permissions = [
    {
      icon: "Mail",
      title: "Accès Gmail",
      description: "Envoi d\'emails via votre compte Gmail",
      details: "Nécessaire pour envoyer des campagnes email automatisées depuis votre adresse Gmail professionnelle. Aucun email ne sera lu ou supprimé."
    },
    {
      icon: "FileSpreadsheet",
      title: "Accès Google Sheets",
      description: "Lecture et écriture dans vos feuilles de calcul",
      details: "Permet de synchroniser vos prospects, suivre les réponses et mettre à jour les statuts de campagne directement dans vos Google Sheets."
    },
    {
      icon: "User",
      title: "Informations de profil",
      description: "Nom et adresse email de votre compte",
      details: "Utilisé pour personnaliser l'interface et identifier l'expéditeur des emails. Ces informations restent privées et sécurisées."
    }
  ];

  const securityFeatures = [
    {
      icon: "Shield",
      title: "Chiffrement SSL/TLS",
      description: "Toutes les communications sont chiffrées"
    },
    {
      icon: "Lock",
      title: "Tokens sécurisés",
      description: "Authentification via OAuth2 de Google"
    },
    {
      icon: "Eye",
      title: "Accès limité",
      description: "Seules les permissions nécessaires sont demandées"
    },
    {
      icon: "Trash2",
      title: "Révocation facile",
      description: "Révoquez l\'accès à tout moment depuis Google"
    }
  ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Main Permissions Card */}
      <div className="bg-card border border-border rounded-lg shadow-subtle p-6 mb-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-foreground">
            Autorisations requises
          </h3>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-1 text-sm text-primary hover:text-primary/80 transition-colors"
          >
            <span>{isExpanded ? 'Masquer' : 'Voir'} les détails</span>
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={16} 
            />
          </button>
        </div>

        <div className="space-y-4">
          {permissions?.map((permission, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5">
                <Icon name={permission?.icon} size={16} className="text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground text-sm">
                  {permission?.title}
                </h4>
                <p className="text-muted-foreground text-xs mt-1">
                  {permission?.description}
                </p>
                {isExpanded && (
                  <p className="text-muted-foreground text-xs mt-2 leading-relaxed">
                    {permission?.details}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Security Features */}
      {isExpanded && (
        <div className="bg-muted/30 border border-border rounded-lg p-6 animate-fade-in">
          <h3 className="text-lg font-medium text-foreground mb-4">
            Sécurité et confidentialité
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {securityFeatures?.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-success/10 rounded-md flex items-center justify-center flex-shrink-0">
                  <Icon name={feature?.icon} size={12} className="text-success" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground text-sm">
                    {feature?.title}
                  </h4>
                  <p className="text-muted-foreground text-xs mt-1">
                    {feature?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* GDPR Compliance */}
          <div className="mt-6 pt-4 border-t border-border">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm font-medium text-foreground">
                Conformité RGPD
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              CampaignFlow respecte le Règlement Général sur la Protection des Données. 
              Vos données sont traitées de manière sécurisée et ne sont jamais partagées 
              avec des tiers. Vous pouvez demander la suppression de vos données à tout moment.
            </p>
          </div>
        </div>
      )}
      {/* Quick Access Links */}
      <div className="mt-4 text-center">
        <div className="flex items-center justify-center space-x-6 text-xs text-muted-foreground">
          <a 
            href="#" 
            className="hover:text-foreground transition-colors flex items-center space-x-1"
          >
            <Icon name="FileText" size={12} />
            <span>Politique de confidentialité</span>
          </a>
          <a 
            href="#" 
            className="hover:text-foreground transition-colors flex items-center space-x-1"
          >
            <Icon name="HelpCircle" size={12} />
            <span>Centre d'aide</span>
          </a>
          <a 
            href="#" 
            className="hover:text-foreground transition-colors flex items-center space-x-1"
          >
            <Icon name="Mail" size={12} />
            <span>Support</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default PermissionsInfo;