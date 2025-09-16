import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SequenceTimeline = ({ 
  sequences, 
  activeSequence, 
  onSequenceSelect, 
  onAddSequence, 
  onDeleteSequence, 
  onReorderSequence 
}) => {
  const [draggedIndex, setDraggedIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, dropIndex) => {
    e?.preventDefault();
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      onReorderSequence(draggedIndex, dropIndex);
    }
    setDraggedIndex(null);
  };

  const getSequenceIcon = (type) => {
    switch (type) {
      case 'initial':
        return 'Send';
      case 'followup':
        return 'Reply';
      default:
        return 'Mail';
    }
  };

  const getSequenceStatus = (sequence) => {
    if (sequence?.isActive) return 'active';
    if (sequence?.isDraft) return 'draft';
    return 'inactive';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success';
      case 'draft':
        return 'bg-warning';
      case 'inactive':
        return 'bg-muted-foreground';
      default:
        return 'bg-muted-foreground';
    }
  };

  return (
    <div className="w-80 bg-card border-r border-border h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-foreground">Séquence Email</h2>
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconSize={16}
            onClick={onAddSequence}
            className="text-xs"
          >
            Ajouter
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Gérez vos étapes d'email automatisées
        </p>
      </div>
      {/* Sequence List */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-3">
          {sequences?.map((sequence, index) => (
            <div key={sequence?.id} className="relative">
              {/* Sequence Item */}
              <div
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, index)}
                className={`relative p-4 rounded-lg border cursor-pointer transition-all duration-200 ${
                  activeSequence?.id === sequence?.id
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-border bg-card hover:border-primary/50 hover:shadow-sm'
                } ${draggedIndex === index ? 'opacity-50' : ''}`}
                onClick={() => onSequenceSelect(sequence)}
              >
                {/* Drag Handle */}
                <div className="absolute left-2 top-1/2 transform -translate-y-1/2 opacity-40 hover:opacity-100">
                  <Icon name="GripVertical" size={14} className="text-muted-foreground" />
                </div>

                {/* Content */}
                <div className="ml-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={getSequenceIcon(sequence?.type)} 
                        size={16} 
                        className="text-primary" 
                      />
                      <span className="text-sm font-medium text-foreground">
                        {sequence?.name}
                      </span>
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(getSequenceStatus(sequence))}`} />
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Trash2"
                      iconSize={14}
                      onClick={(e) => {
                        e?.stopPropagation();
                        onDeleteSequence(sequence?.id);
                      }}
                      className="text-destructive hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">
                      Délai: {sequence?.delay}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      Sujet: {sequence?.subject || 'Non défini'}
                    </p>
                  </div>

                  {/* Preview */}
                  <div className="mt-2 p-2 bg-muted/30 rounded text-xs text-muted-foreground line-clamp-2">
                    {sequence?.content ? 
                      sequence?.content?.replace(/<[^>]*>/g, '')?.substring(0, 80) + '...' :
                      'Contenu non défini'
                    }
                  </div>
                </div>
              </div>

              {/* Connector Line */}
              {index < sequences?.length - 1 && (
                <div className="flex justify-center py-2">
                  <div className="w-px h-4 bg-border"></div>
                  <Icon name="ArrowDown" size={12} className="text-muted-foreground mx-2" />
                  <div className="w-px h-4 bg-border"></div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {sequences?.length === 0 && (
          <div className="text-center py-8">
            <Icon name="Mail" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-sm font-medium text-foreground mb-2">
              Aucune séquence
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Commencez par créer votre première séquence email
            </p>
            <Button
              variant="outline"
              size="sm"
              iconName="Plus"
              iconSize={16}
              onClick={onAddSequence}
            >
              Créer une séquence
            </Button>
          </div>
        )}
      </div>
      {/* Sequence Logic Info */}
      <div className="p-4 border-t border-border bg-muted/20">
        <div className="space-y-2">
          <h4 className="text-xs font-medium text-foreground">Logique de séquence</h4>
          <div className="space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Icon name="Clock" size={12} />
              <span>Envoi conditionnel basé sur les réponses</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={12} />
              <span>Détection automatique des threads</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Calendar" size={12} />
              <span>Respect des fenêtres temporelles</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SequenceTimeline;