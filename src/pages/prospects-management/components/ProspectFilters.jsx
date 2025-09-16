import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ProspectFilters = ({ 
  filters, 
  onFiltersChange, 
  totalCount = 0, 
  filteredCount = 0,
  onClearFilters,
  onRefreshData 
}) => {
  const [searchTerm, setSearchTerm] = useState(filters?.search || '');

  const replyStatusOptions = [
    { value: 'all', label: 'Tous les statuts' },
    { value: 'no_reply', label: 'Aucune réponse' },
    { value: 'replied', label: 'A répondu' },
    { value: 'bounced', label: 'Email rejeté' },
    { value: 'unsubscribed', label: 'Désabonné' }
  ];

  const sequenceStepOptions = [
    { value: 'all', label: 'Toutes les étapes' },
    { value: 'j0', label: 'Email initial (J0)' },
    { value: 'j3', label: 'Relance J+3' },
    { value: 'j7', label: 'Relance J+7' },
    { value: 'j14', label: 'Relance J+14' },
    { value: 'completed', label: 'Séquence terminée' }
  ];

  const ownerEmailOptions = [
    { value: 'all', label: 'Tous les propriétaires' },
    { value: 'marie.dubois@example.com', label: 'marie.dubois@example.com' },
    { value: 'pierre.martin@example.com', label: 'pierre.martin@example.com' },
    { value: 'sophie.bernard@example.com', label: 'sophie.bernard@example.com' }
  ];

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchTerm(value);
    onFiltersChange({ ...filters, search: value });
  };

  const handleFilterChange = (filterKey, value) => {
    onFiltersChange({ ...filters, [filterKey]: value });
  };

  const hasActiveFilters = () => {
    return filters?.replyStatus !== 'all' || 
           filters?.sequenceStep !== 'all' || 
           filters?.ownerEmail !== 'all' || 
           filters?.search;
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} className="text-muted-foreground" />
          <h3 className="text-lg font-semibold text-foreground">Filtres des Prospects</h3>
          {hasActiveFilters() && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">
                {filteredCount} sur {totalCount} prospects
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                iconName="X"
                iconSize={14}
                className="text-muted-foreground hover:text-foreground"
              >
                Effacer
              </Button>
            </div>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onRefreshData}
          iconName="RefreshCw"
          iconSize={16}
          className="text-muted-foreground hover:text-foreground"
        >
          Actualiser
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Search Input */}
        <div className="lg:col-span-1">
          <Input
            type="search"
            placeholder="Rechercher par nom, société, email..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full"
          />
        </div>

        {/* Reply Status Filter */}
        <div>
          <Select
            placeholder="Statut de réponse"
            options={replyStatusOptions}
            value={filters?.replyStatus}
            onChange={(value) => handleFilterChange('replyStatus', value)}
          />
        </div>

        {/* Sequence Step Filter */}
        <div>
          <Select
            placeholder="Étape de séquence"
            options={sequenceStepOptions}
            value={filters?.sequenceStep}
            onChange={(value) => handleFilterChange('sequenceStep', value)}
          />
        </div>

        {/* Owner Email Filter */}
        <div>
          <Select
            placeholder="Email propriétaire"
            options={ownerEmailOptions}
            value={filters?.ownerEmail}
            onChange={(value) => handleFilterChange('ownerEmail', value)}
          />
        </div>
      </div>
      {/* Active Filters Summary */}
      {hasActiveFilters() && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Filtres actifs:</span>
            {filters?.replyStatus !== 'all' && (
              <div className="flex items-center bg-primary/10 text-primary px-2 py-1 rounded-md text-sm">
                <span>Statut: {replyStatusOptions?.find(opt => opt?.value === filters?.replyStatus)?.label}</span>
                <button
                  onClick={() => handleFilterChange('replyStatus', 'all')}
                  className="ml-2 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            {filters?.sequenceStep !== 'all' && (
              <div className="flex items-center bg-primary/10 text-primary px-2 py-1 rounded-md text-sm">
                <span>Étape: {sequenceStepOptions?.find(opt => opt?.value === filters?.sequenceStep)?.label}</span>
                <button
                  onClick={() => handleFilterChange('sequenceStep', 'all')}
                  className="ml-2 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            {filters?.ownerEmail !== 'all' && (
              <div className="flex items-center bg-primary/10 text-primary px-2 py-1 rounded-md text-sm">
                <span>Propriétaire: {filters?.ownerEmail}</span>
                <button
                  onClick={() => handleFilterChange('ownerEmail', 'all')}
                  className="ml-2 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
            {filters?.search && (
              <div className="flex items-center bg-primary/10 text-primary px-2 py-1 rounded-md text-sm">
                <span>Recherche: "{filters?.search}"</span>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    handleFilterChange('search', '');
                  }}
                  className="ml-2 hover:text-primary/80"
                >
                  <Icon name="X" size={12} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProspectFilters;