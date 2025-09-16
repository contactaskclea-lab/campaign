import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ImportToolbar = ({ 
  onImportCSV, 
  onAddProspect, 
  onSyncGoogleSheets,
  syncStatus = 'idle',
  lastSyncTime 
}) => {
  const [showImportModal, setShowImportModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [importFile, setImportFile] = useState(null);
  const [columnMapping, setColumnMapping] = useState({});
  const [newProspect, setNewProspect] = useState({
    name: '',
    company: '',
    email: '',
    ownerEmail: 'marie.dubois@example.com'
  });

  const availableColumns = [
    { value: 'name', label: 'Nom' },
    { value: 'company', label: 'Société' },
    { value: 'email', label: 'Email' },
    { value: 'phone', label: 'Téléphone' },
    { value: 'position', label: 'Poste' },
    { value: 'website', label: 'Site web' },
    { value: 'industry', label: 'Secteur' },
    { value: 'ownerEmail', label: 'Email propriétaire' }
  ];

  const ownerEmailOptions = [
    { value: 'marie.dubois@example.com', label: 'marie.dubois@example.com' },
    { value: 'pierre.martin@example.com', label: 'pierre.martin@example.com' },
    { value: 'sophie.bernard@example.com', label: 'sophie.bernard@example.com' }
  ];

  const handleFileChange = (e) => {
    const file = e?.target?.files?.[0];
    if (file && file?.type === 'text/csv') {
      setImportFile(file);
      // Simulate CSV parsing for column detection
      setColumnMapping({
        'Nom': 'name',
        'Société': 'company',
        'Email': 'email'
      });
    }
  };

  const handleImportSubmit = () => {
    if (importFile && Object.keys(columnMapping)?.length > 0) {
      onImportCSV(importFile, columnMapping);
      setShowImportModal(false);
      setImportFile(null);
      setColumnMapping({});
    }
  };

  const handleAddProspect = () => {
    if (newProspect?.name && newProspect?.email) {
      onAddProspect(newProspect);
      setShowAddModal(false);
      setNewProspect({
        name: '',
        company: '',
        email: '',
        ownerEmail: 'marie.dubois@example.com'
      });
    }
  };

  const getSyncStatusIcon = () => {
    switch (syncStatus) {
      case 'syncing':
        return <Icon name="RefreshCw" size={16} className="animate-spin text-primary" />;
      case 'success':
        return <Icon name="CheckCircle" size={16} className="text-success" />;
      case 'error':
        return <Icon name="AlertCircle" size={16} className="text-destructive" />;
      default:
        return <Icon name="Cloud" size={16} className="text-muted-foreground" />;
    }
  };

  const getSyncStatusText = () => {
    switch (syncStatus) {
      case 'syncing':
        return 'Synchronisation en cours...';
      case 'success':
        return `Dernière sync: ${lastSyncTime ? new Date(lastSyncTime)?.toLocaleString('fr-FR') : 'Jamais'}`;
      case 'error':
        return 'Erreur de synchronisation';
      default:
        return 'Prêt à synchroniser';
    }
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon name="Upload" size={20} className="text-muted-foreground" />
            <h3 className="text-lg font-semibold text-foreground">Gestion des Données</h3>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            {getSyncStatusIcon()}
            <span>{getSyncStatusText()}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="default"
            onClick={() => setShowAddModal(true)}
            iconName="UserPlus"
            iconSize={16}
          >
            Ajouter un prospect
          </Button>

          <Button
            variant="outline"
            onClick={() => setShowImportModal(true)}
            iconName="Upload"
            iconSize={16}
          >
            Importer CSV
          </Button>

          <Button
            variant="outline"
            onClick={onSyncGoogleSheets}
            disabled={syncStatus === 'syncing'}
            iconName="RefreshCw"
            iconSize={16}
            className={syncStatus === 'syncing' ? 'animate-pulse' : ''}
          >
            Synchroniser Google Sheets
          </Button>

          <div className="ml-auto flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full" />
              <span>Synchronisé</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-warning rounded-full" />
              <span>En attente</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-destructive rounded-full" />
              <span>Erreur</span>
            </div>
          </div>
        </div>
      </div>
      {/* Add Prospect Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Ajouter un Prospect</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddModal(false)}
                iconName="X"
                iconSize={16}
              />
            </div>

            <div className="space-y-4">
              <Input
                label="Nom complet"
                type="text"
                placeholder="Jean Dupont"
                value={newProspect?.name}
                onChange={(e) => setNewProspect({...newProspect, name: e?.target?.value})}
                required
              />

              <Input
                label="Société"
                type="text"
                placeholder="Entreprise SARL"
                value={newProspect?.company}
                onChange={(e) => setNewProspect({...newProspect, company: e?.target?.value})}
              />

              <Input
                label="Email"
                type="email"
                placeholder="jean.dupont@entreprise.com"
                value={newProspect?.email}
                onChange={(e) => setNewProspect({...newProspect, email: e?.target?.value})}
                required
              />

              <Select
                label="Email propriétaire"
                options={ownerEmailOptions}
                value={newProspect?.ownerEmail}
                onChange={(value) => setNewProspect({...newProspect, ownerEmail: value})}
              />
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowAddModal(false)}
              >
                Annuler
              </Button>
              <Button
                variant="default"
                onClick={handleAddProspect}
                disabled={!newProspect?.name || !newProspect?.email}
              >
                Ajouter
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Import CSV Modal */}
      {showImportModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 w-full max-w-2xl mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Importer des Prospects</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowImportModal(false)}
                iconName="X"
                iconSize={16}
              />
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Fichier CSV
                </label>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Formats acceptés: CSV. Taille maximale: 10MB
                </p>
              </div>

              {importFile && Object.keys(columnMapping)?.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-3">Correspondance des Colonnes</h4>
                  <div className="space-y-3">
                    {Object.entries(columnMapping)?.map(([csvColumn, mappedColumn]) => (
                      <div key={csvColumn} className="flex items-center space-x-3">
                        <div className="flex-1">
                          <span className="text-sm text-foreground">{csvColumn}</span>
                        </div>
                        <Icon name="ArrowRight" size={16} className="text-muted-foreground" />
                        <div className="flex-1">
                          <Select
                            options={[
                              { value: '', label: 'Ignorer cette colonne' },
                              ...availableColumns
                            ]}
                            value={mappedColumn}
                            onChange={(value) => setColumnMapping({
                              ...columnMapping,
                              [csvColumn]: value
                            })}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowImportModal(false)}
              >
                Annuler
              </Button>
              <Button
                variant="default"
                onClick={handleImportSubmit}
                disabled={!importFile || Object.keys(columnMapping)?.length === 0}
                iconName="Upload"
                iconSize={16}
              >
                Importer
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ImportToolbar;