import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import ProspectFilters from './components/ProspectFilters';
import ProspectTable from './components/ProspectTable';
import ImportToolbar from './components/ImportToolbar';
import ProspectStats from './components/ProspectStats';
import MobileProspectCard from './components/MobileProspectCard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const ProspectsManagement = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedProspects, setSelectedProspects] = useState([]);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });
  const [syncStatus, setSyncStatus] = useState('idle');
  const [lastSyncTime, setLastSyncTime] = useState(new Date()?.toISOString());
  
  const [filters, setFilters] = useState({
    search: '',
    replyStatus: 'all',
    sequenceStep: 'all',
    ownerEmail: 'all'
  });

  // Mock prospects data
  const mockProspects = [
    {
      id: 1,
      name: "Marie Dubois",
      company: "TechCorp SARL",
      email: "marie.dubois@techcorp.fr",
      phone: "+33 1 23 45 67 89",
      position: "Directrice Marketing",
      replyStatus: "replied",
      currentStep: "j3",
      ownerEmail: "marie.dubois@example.com",
      lastActivity: "2025-01-15T10:30:00Z",
      website: "https://techcorp.fr",
      industry: "Technologie"
    },
    {
      id: 2,
      name: "Pierre Martin",
      company: "InnovateLab",
      email: "pierre.martin@innovatelab.com",
      phone: "+33 1 34 56 78 90",
      position: "CEO",
      replyStatus: "no_reply",
      currentStep: "j7",
      ownerEmail: "pierre.martin@example.com",
      lastActivity: "2025-01-14T14:20:00Z",
      website: "https://innovatelab.com",
      industry: "Recherche & Développement"
    },
    {
      id: 3,
      name: "Sophie Bernard",
      company: "DigitalFlow",
      email: "sophie.bernard@digitalflow.fr",
      phone: "+33 1 45 67 89 01",
      position: "Responsable Commercial",
      replyStatus: "bounced",
      currentStep: "j0",
      ownerEmail: "sophie.bernard@example.com",
      lastActivity: "2025-01-13T09:15:00Z",
      website: "https://digitalflow.fr",
      industry: "Services Numériques"
    },
    {
      id: 4,
      name: "Jean Dupont",
      company: "StartupVision",
      email: "jean.dupont@startupvision.com",
      phone: "+33 1 56 78 90 12",
      position: "Fondateur",
      replyStatus: "unsubscribed",
      currentStep: "completed",
      ownerEmail: "marie.dubois@example.com",
      lastActivity: "2025-01-12T16:45:00Z",
      website: "https://startupvision.com",
      industry: "Conseil"
    },
    {
      id: 5,
      name: "Camille Rousseau",
      company: "GreenTech Solutions",
      email: "camille.rousseau@greentech.fr",
      phone: "+33 1 67 89 01 23",
      position: "Directrice Technique",
      replyStatus: "no_reply",
      currentStep: "j14",
      ownerEmail: "pierre.martin@example.com",
      lastActivity: "2025-01-11T11:30:00Z",
      website: "https://greentech.fr",
      industry: "Environnement"
    },
    {
      id: 6,
      name: "Lucas Moreau",
      company: "CloudFirst",
      email: "lucas.moreau@cloudfirst.com",
      phone: "+33 1 78 90 12 34",
      position: "Architecte Cloud",
      replyStatus: "replied",
      currentStep: "j0",
      ownerEmail: "sophie.bernard@example.com",
      lastActivity: "2025-01-16T08:20:00Z",
      website: "https://cloudfirst.com",
      industry: "Cloud Computing"
    }
  ];

  // Filter and sort prospects
  const filteredAndSortedProspects = useMemo(() => {
    let filtered = mockProspects?.filter(prospect => {
      const matchesSearch = !filters?.search || 
        prospect?.name?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        prospect?.company?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
        prospect?.email?.toLowerCase()?.includes(filters?.search?.toLowerCase());
      
      const matchesReplyStatus = filters?.replyStatus === 'all' || prospect?.replyStatus === filters?.replyStatus;
      const matchesSequenceStep = filters?.sequenceStep === 'all' || prospect?.currentStep === filters?.sequenceStep;
      const matchesOwnerEmail = filters?.ownerEmail === 'all' || prospect?.ownerEmail === filters?.ownerEmail;

      return matchesSearch && matchesReplyStatus && matchesSequenceStep && matchesOwnerEmail;
    });

    // Sort prospects
    if (sortConfig?.key) {
      filtered?.sort((a, b) => {
        let aValue = a?.[sortConfig?.key];
        let bValue = b?.[sortConfig?.key];

        if (sortConfig?.key === 'lastActivity') {
          aValue = new Date(aValue);
          bValue = new Date(bValue);
        }

        if (aValue < bValue) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return filtered;
  }, [filters, sortConfig]);

  // Calculate stats
  const stats = useMemo(() => {
    const total = mockProspects?.length;
    const replied = mockProspects?.filter(p => p?.replyStatus === 'replied')?.length;
    const inProgress = mockProspects?.filter(p => p?.replyStatus === 'no_reply')?.length;
    const unsubscribed = mockProspects?.filter(p => p?.replyStatus === 'unsubscribed')?.length;

    return { total, replied, inProgress, unsubscribed };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    setSelectedProspects([]);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      replyStatus: 'all',
      sequenceStep: 'all',
      ownerEmail: 'all'
    });
    setSelectedProspects([]);
  };

  const handleRefreshData = () => {
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('success');
      setLastSyncTime(new Date()?.toISOString());
    }, 2000);
  };

  const handleImportCSV = (file, columnMapping) => {
    console.log('Importing CSV:', file, columnMapping);
    // Simulate import process
    setTimeout(() => {
      alert('Import CSV réussi ! 25 nouveaux prospects ajoutés.');
    }, 1000);
  };

  const handleAddProspect = (prospectData) => {
    console.log('Adding prospect:', prospectData);
    alert(`Prospect "${prospectData?.name}" ajouté avec succès !`);
  };

  const handleSyncGoogleSheets = () => {
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('success');
      setLastSyncTime(new Date()?.toISOString());
      alert('Synchronisation Google Sheets terminée avec succès !');
    }, 3000);
  };

  const handleProspectEdit = (prospectId, editValues) => {
    console.log('Editing prospect:', prospectId, editValues);
    alert(`Prospect mis à jour avec succès !`);
  };

  const handleBulkAction = (action, prospectIds = selectedProspects) => {
    switch (action) {
      case 'assign_campaign':
        alert(`${prospectIds?.length} prospect(s) assigné(s) à la campagne.`);
        break;
      case 'remove':
        alert(`${prospectIds?.length} prospect(s) supprimé(s).`);
        setSelectedProspects([]);
        break;
      case 'view_details': console.log('Viewing details for:', prospectIds);
        break;
      default:
        console.log('Unknown action:', action);
    }
  };

  const handleSort = (newSortConfig) => {
    setSortConfig(newSortConfig);
  };

  const handleSelectionChange = (newSelection) => {
    setSelectedProspects(newSelection);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar isCollapsed={sidebarCollapsed} />
      <main className={`transition-all duration-300 ${
        sidebarCollapsed ? 'ml-16' : 'ml-64'
      } pt-16`}>
        <div className="p-6">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Gestion des Prospects</h1>
              <p className="text-muted-foreground mt-1">
                Gérez vos contacts et synchronisez avec Google Sheets
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                iconName={sidebarCollapsed ? "PanelLeftOpen" : "PanelLeftClose"}
                iconSize={16}
                className="lg:hidden"
              />
              <Button
                variant="outline"
                onClick={() => window.location.href = '/campaign-dashboard'}
                iconName="ArrowLeft"
                iconSize={16}
              >
                Retour au tableau de bord
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <ProspectStats stats={stats} />

          {/* Import Toolbar */}
          <ImportToolbar
            onImportCSV={handleImportCSV}
            onAddProspect={handleAddProspect}
            onSyncGoogleSheets={handleSyncGoogleSheets}
            syncStatus={syncStatus}
            lastSyncTime={lastSyncTime}
          />

          {/* Filters */}
          <ProspectFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            totalCount={mockProspects?.length}
            filteredCount={filteredAndSortedProspects?.length}
            onClearFilters={handleClearFilters}
            onRefreshData={handleRefreshData}
          />

          {/* Results Summary */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                {filteredAndSortedProspects?.length} prospect(s) trouvé(s)
              </span>
              {selectedProspects?.length > 0 && (
                <span className="text-sm font-medium text-primary">
                  {selectedProspects?.length} sélectionné(s)
                </span>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-muted-foreground">
                Dernière sync: {new Date(lastSyncTime)?.toLocaleString('fr-FR')}
              </span>
              <div className={`w-2 h-2 rounded-full ${
                syncStatus === 'success' ? 'bg-success' :
                syncStatus === 'syncing' ? 'bg-warning animate-pulse' :
                syncStatus === 'error'? 'bg-destructive' : 'bg-muted-foreground'
              }`} />
            </div>
          </div>

          {/* Desktop Table / Mobile Cards */}
          {isMobile ? (
            <div className="space-y-4">
              {filteredAndSortedProspects?.map((prospect) => (
                <MobileProspectCard
                  key={prospect?.id}
                  prospect={prospect}
                  isSelected={selectedProspects?.includes(prospect?.id)}
                  onSelectionChange={(id, checked) => {
                    if (checked) {
                      setSelectedProspects([...selectedProspects, id]);
                    } else {
                      setSelectedProspects(selectedProspects?.filter(selectedId => selectedId !== id));
                    }
                  }}
                  onEdit={(prospect) => console.log('Edit prospect:', prospect)}
                  onViewDetails={(prospect) => console.log('View details:', prospect)}
                />
              ))}
            </div>
          ) : (
            <ProspectTable
              prospects={filteredAndSortedProspects}
              selectedProspects={selectedProspects}
              onSelectionChange={handleSelectionChange}
              onProspectEdit={handleProspectEdit}
              onBulkAction={handleBulkAction}
              sortConfig={sortConfig}
              onSort={handleSort}
            />
          )}

          {/* Empty State */}
          {filteredAndSortedProspects?.length === 0 && (
            <div className="text-center py-12">
              <Icon name="Users" size={48} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">
                Aucun prospect trouvé
              </h3>
              <p className="text-muted-foreground mb-6">
                Aucun prospect ne correspond aux critères de filtrage actuels.
              </p>
              <div className="flex justify-center space-x-3">
                <Button
                  variant="outline"
                  onClick={handleClearFilters}
                  iconName="RotateCcw"
                  iconSize={16}
                >
                  Réinitialiser les filtres
                </Button>
                <Button
                  variant="default"
                  onClick={() => handleAddProspect}
                  iconName="UserPlus"
                  iconSize={16}
                >
                  Ajouter un prospect
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ProspectsManagement;