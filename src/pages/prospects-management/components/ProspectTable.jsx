import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProspectTable = ({ 
  prospects, 
  selectedProspects, 
  onSelectionChange, 
  onProspectEdit,
  onBulkAction,
  sortConfig,
  onSort 
}) => {
  const [editingProspect, setEditingProspect] = useState(null);
  const [editValues, setEditValues] = useState({});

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

  const handleSelectAll = (checked) => {
    if (checked) {
      onSelectionChange(prospects?.map(p => p?.id));
    } else {
      onSelectionChange([]);
    }
  };

  const handleSelectProspect = (prospectId, checked) => {
    if (checked) {
      onSelectionChange([...selectedProspects, prospectId]);
    } else {
      onSelectionChange(selectedProspects?.filter(id => id !== prospectId));
    }
  };

  const handleEditStart = (prospect) => {
    setEditingProspect(prospect?.id);
    setEditValues({
      name: prospect?.name,
      company: prospect?.company,
      email: prospect?.email
    });
  };

  const handleEditSave = () => {
    onProspectEdit(editingProspect, editValues);
    setEditingProspect(null);
    setEditValues({});
  };

  const handleEditCancel = () => {
    setEditingProspect(null);
    setEditValues({});
  };

  const handleSortClick = (column) => {
    let direction = 'asc';
    if (sortConfig?.key === column && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    onSort({ key: column, direction });
  };

  const getSortIcon = (column) => {
    if (sortConfig?.key !== column) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' 
      ? <Icon name="ArrowUp" size={14} className="text-foreground" />
      : <Icon name="ArrowDown" size={14} className="text-foreground" />;
  };

  const isAllSelected = prospects?.length > 0 && selectedProspects?.length === prospects?.length;
  const isPartiallySelected = selectedProspects?.length > 0 && selectedProspects?.length < prospects?.length;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Table Header with Bulk Actions */}
      {selectedProspects?.length > 0 && (
        <div className="bg-primary/5 border-b border-border px-6 py-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">
              {selectedProspects?.length} prospect(s) sélectionné(s)
            </span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkAction('assign_campaign')}
                iconName="Mail"
                iconSize={14}
              >
                Assigner à une campagne
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onBulkAction('remove')}
                iconName="Trash2"
                iconSize={14}
                className="text-destructive hover:text-destructive"
              >
                Supprimer
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/30">
            <tr>
              <th className="w-12 px-6 py-3 text-left">
                <Checkbox
                  checked={isAllSelected}
                  indeterminate={isPartiallySelected}
                  onChange={(e) => handleSelectAll(e?.target?.checked)}
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSortClick('name')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Nom</span>
                  {getSortIcon('name')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSortClick('company')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Société</span>
                  {getSortIcon('company')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSortClick('email')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Email</span>
                  {getSortIcon('email')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSortClick('replyStatus')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Statut</span>
                  {getSortIcon('replyStatus')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSortClick('currentStep')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Étape</span>
                  {getSortIcon('currentStep')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSortClick('ownerEmail')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Propriétaire</span>
                  {getSortIcon('ownerEmail')}
                </button>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                <button
                  onClick={() => handleSortClick('lastActivity')}
                  className="flex items-center space-x-1 hover:text-foreground"
                >
                  <span>Dernière activité</span>
                  {getSortIcon('lastActivity')}
                </button>
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border">
            {prospects?.map((prospect) => (
              <tr key={prospect?.id} className="hover:bg-muted/20 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <Checkbox
                    checked={selectedProspects?.includes(prospect?.id)}
                    onChange={(e) => handleSelectProspect(prospect?.id, e?.target?.checked)}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingProspect === prospect?.id ? (
                    <input
                      type="text"
                      value={editValues?.name}
                      onChange={(e) => setEditValues({...editValues, name: e?.target?.value})}
                      className="w-full px-2 py-1 text-sm border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  ) : (
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">
                            {prospect?.name?.charAt(0)?.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-foreground">{prospect?.name}</div>
                      </div>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingProspect === prospect?.id ? (
                    <input
                      type="text"
                      value={editValues?.company}
                      onChange={(e) => setEditValues({...editValues, company: e?.target?.value})}
                      className="w-full px-2 py-1 text-sm border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  ) : (
                    <div className="text-sm text-foreground">{prospect?.company}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {editingProspect === prospect?.id ? (
                    <input
                      type="email"
                      value={editValues?.email}
                      onChange={(e) => setEditValues({...editValues, email: e?.target?.value})}
                      className="w-full px-2 py-1 text-sm border border-border rounded focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  ) : (
                    <div className="text-sm text-muted-foreground">{prospect?.email}</div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(prospect?.replyStatus)}`}>
                    {getStatusLabel(prospect?.replyStatus)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="text-sm text-foreground">{getStepLabel(prospect?.currentStep)}</div>
                    {prospect?.currentStep !== 'completed' && (
                      <Icon name="Clock" size={14} className="ml-2 text-muted-foreground" />
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-muted-foreground">{prospect?.ownerEmail}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-muted-foreground">
                    {new Date(prospect.lastActivity)?.toLocaleDateString('fr-FR')}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  {editingProspect === prospect?.id ? (
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleEditSave}
                        iconName="Check"
                        iconSize={14}
                        className="text-success hover:text-success"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleEditCancel}
                        iconName="X"
                        iconSize={14}
                        className="text-muted-foreground hover:text-foreground"
                      />
                    </div>
                  ) : (
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditStart(prospect)}
                        iconName="Edit2"
                        iconSize={14}
                        className="text-muted-foreground hover:text-foreground"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onBulkAction('view_details', [prospect?.id])}
                        iconName="Eye"
                        iconSize={14}
                        className="text-muted-foreground hover:text-foreground"
                      />
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {prospects?.length === 0 && (
        <div className="text-center py-12">
          <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">Aucun prospect trouvé</h3>
          <p className="text-muted-foreground">
            Aucun prospect ne correspond aux critères de filtrage actuels.
          </p>
        </div>
      )}
    </div>
  );
};

export default ProspectTable;