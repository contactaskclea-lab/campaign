import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const MobileProspectCard = ({ 
  prospect, 
  isSelected, 
  onSelectionChange, 
  onEdit,
  onViewDetails 
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'replied':
        return 'bg-success text-success-foreground';
      case 'bounced':
        return 'bg-destructive text-destructive-foreground';
      case 'unsubscribed':
        return 'bg-warning text-warning-foreground';
      case 'no_reply':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'replied':
        return 'Répondu';
      case 'bounced':
        return 'Rejeté';
      case 'unsubscribed':
        return 'Désabonné';
      case 'no_reply':
        return 'Aucune réponse';
      default:
        return 'Inconnu';
    }
  };

  const getStepLabel = (step) => {
    switch (step) {
      case 'j0':
        return 'Email initial';
      case 'j3':
        return 'Relance J+3';
      case 'j7':
        return 'Relance J+7';
      case 'j14':
        return 'Relance J+14';
      case 'completed':
        return 'Terminé';
      default:
        return step;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-4">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-start space-x-3 flex-1">
          <Checkbox
            checked={isSelected}
            onChange={(e) => onSelectionChange(prospect?.id, e?.target?.checked)}
            className="mt-1"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-medium text-primary">
                  {prospect?.name?.charAt(0)?.toUpperCase()}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium text-foreground truncate">{prospect?.name}</h3>
                <p className="text-xs text-muted-foreground truncate">{prospect?.company}</p>
              </div>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
          iconSize={16}
          className="text-muted-foreground"
        />
      </div>
      {/* Status and Step */}
      <div className="flex items-center justify-between mb-3">
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(prospect?.replyStatus)}`}>
          {getStatusLabel(prospect?.replyStatus)}
        </span>
        <div className="flex items-center text-xs text-muted-foreground">
          <Icon name="Clock" size={12} className="mr-1" />
          {getStepLabel(prospect?.currentStep)}
        </div>
      </div>
      {/* Email */}
      <div className="mb-3">
        <p className="text-sm text-muted-foreground truncate">{prospect?.email}</p>
      </div>
      {/* Expanded Details */}
      {isExpanded && (
        <div className="border-t border-border pt-3 mt-3 space-y-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted-foreground">Propriétaire:</span>
              <p className="text-foreground truncate">{prospect?.ownerEmail}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Dernière activité:</span>
              <p className="text-foreground">
                {new Date(prospect.lastActivity)?.toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>

          {/* Additional Details */}
          {prospect?.phone && (
            <div className="text-sm">
              <span className="text-muted-foreground">Téléphone:</span>
              <p className="text-foreground">{prospect?.phone}</p>
            </div>
          )}

          {prospect?.position && (
            <div className="text-sm">
              <span className="text-muted-foreground">Poste:</span>
              <p className="text-foreground">{prospect?.position}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-2 pt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(prospect)}
              iconName="Edit2"
              iconSize={14}
              className="text-muted-foreground hover:text-foreground"
            >
              Modifier
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewDetails(prospect)}
              iconName="Eye"
              iconSize={14}
              className="text-muted-foreground hover:text-foreground"
            >
              Détails
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MobileProspectCard;