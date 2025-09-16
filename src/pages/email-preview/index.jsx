import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EmailPreviewHeader from './components/EmailPreviewHeader';
import EmailClientMockup from './components/EmailClientMockup';
import PlaceholderValidationPanel from './components/PlaceholderValidationPanel';
import SourceComparisonPanel from './components/SourceComparisonPanel';
import PreviewStats from './components/PreviewStats';
import Icon from '../../components/AppIcon';


const EmailPreview = () => {
  const navigate = useNavigate();
  const [selectedProspect, setSelectedProspect] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeView, setActiveView] = useState('preview');

  // Mock email data - would come from email sequence editor
  const emailData = {
    subject: "Bonjour {name}, une opportunité pour {company}",
    content: `<p>Bonjour {name},</p>

<p>J'espère que ce message vous trouve en bonne santé. Je me permets de vous contacter car j'ai remarqué que <strong>{company}</strong> pourrait bénéficier de nos solutions d'automatisation marketing.</p>

<p>En tant que {position}, vous savez probablement à quel point il peut être difficile de maintenir un engagement constant avec vos prospects tout en gérant vos autres responsabilités.</p>

<p>Nos clients dans votre secteur ont vu une augmentation moyenne de 40% de leur taux de conversion grâce à nos séquences email automatisées.</p>

<p>Seriez-vous disponible pour un appel de 15 minutes cette semaine pour discuter de la façon dont nous pourrions aider {company} à atteindre ses objectifs marketing ?</p>

<p>Cordialement,<br>
Jean Dupont</p>`,
    senderName: "Jean Dupont",
    senderEmail: "jean.dupont@campaignflow.fr",
    senderTitle: "Consultant Marketing Digital",
    senderCompany: "CampaignFlow Solutions",
    senderPhone: "+33 1 23 45 67 89"
  };

  // Mock prospects data - would come from Google Sheets
  const prospects = [
    {
      id: 1,
      name: "Marie Dubois",
      email: "marie.dubois@techcorp.fr",
      company: "TechCorp France",
      position: "Directrice Marketing",
      phone: "+33 1 45 67 89 01",
      website: "www.techcorp.fr"
    },
    {
      id: 2,
      name: "Pierre Martin",
      email: "pierre.martin@innovate.com",
      company: "Innovate Solutions",
      position: "CEO",
      phone: "+33 1 56 78 90 12",
      website: "www.innovate-solutions.com"
    },
    {
      id: 3,
      name: "Sophie Laurent",
      email: "sophie.laurent@digitalplus.fr",
      company: "Digital Plus",
      position: "Responsable Commercial",
      phone: "+33 1 67 89 01 23",
      website: "www.digitalplus.fr"
    },
    {
      id: 4,
      name: "Thomas Bernard",
      email: "thomas.bernard@startup.io",
      company: "StartupIO",
      position: "Fondateur",
      phone: "+33 1 78 90 12 34",
      website: "www.startup.io"
    },
    {
      id: 5,
      name: "Isabelle Moreau",
      email: "isabelle.moreau@consulting.fr",
      company: "Moreau Consulting",
      position: "Consultante Senior",
      phone: "+33 1 89 01 23 45",
      website: "www.moreau-consulting.fr"
    }
  ];

  useEffect(() => {
    // Auto-select first prospect for better UX
    if (prospects?.length > 0 && !selectedProspect) {
      setSelectedProspect(prospects?.[0]);
    }
  }, []);

  const handleProspectChange = (prospect) => {
    setSelectedProspect(prospect);
  };

  const handleSendTest = async () => {
    if (!selectedProspect) return;
    
    setIsLoading(true);
    try {
      // Mock API call to send test email
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Show success message (could use toast notification)
      alert(`Email de test envoyé à votre adresse avec les données de ${selectedProspect?.name}`);
    } catch (error) {
      alert('Erreur lors de l\'envoi du test email');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToEditor = () => {
    navigate('/email-sequence-editor');
  };

  const viewOptions = [
    { id: 'preview', label: 'Aperçu', icon: 'Eye' },
    { id: 'validation', label: 'Validation', icon: 'CheckSquare' },
    { id: 'comparison', label: 'Comparaison', icon: 'GitCompare' },
    { id: 'stats', label: 'Statistiques', icon: 'BarChart3' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <EmailPreviewHeader
        selectedProspect={selectedProspect}
        prospects={prospects}
        onProspectChange={handleProspectChange}
        onSendTest={handleSendTest}
        onBackToEditor={handleBackToEditor}
        isLoading={isLoading}
      />
      {/* Main Content */}
      <div className="pt-32 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          {/* View Toggle */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {viewOptions?.map((option) => (
                <button
                  key={option?.id}
                  onClick={() => setActiveView(option?.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeView === option?.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-border'
                  }`}
                >
                  <Icon name={option?.icon} size={16} />
                  {option?.label}
                </button>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Preview */}
            <div className="lg:col-span-2">
              {activeView === 'preview' && (
                <EmailClientMockup
                  emailData={emailData}
                  selectedProspect={selectedProspect}
                />
              )}
              {activeView === 'validation' && (
                <PlaceholderValidationPanel
                  selectedProspect={selectedProspect}
                  emailContent={emailData}
                />
              )}
              {activeView === 'comparison' && (
                <SourceComparisonPanel
                  emailContent={emailData}
                  selectedProspect={selectedProspect}
                />
              )}
              {activeView === 'stats' && (
                <PreviewStats
                  emailContent={emailData}
                  selectedProspect={selectedProspect}
                />
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Always show validation panel in sidebar when not main view */}
              {activeView !== 'validation' && (
                <PlaceholderValidationPanel
                  selectedProspect={selectedProspect}
                  emailContent={emailData}
                />
              )}
              
              {/* Always show stats panel in sidebar when not main view */}
              {activeView !== 'stats' && (
                <PreviewStats
                  emailContent={emailData}
                  selectedProspect={selectedProspect}
                />
              )}

              {/* Prospect Details */}
              {selectedProspect && (
                <div className="bg-card border border-border rounded-lg shadow-elevated p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Icon name="User" size={16} className="text-primary" />
                    <h3 className="font-semibold text-foreground">Détails du Prospect</h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Nom
                      </label>
                      <p className="text-sm text-foreground">{selectedProspect?.name}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Entreprise
                      </label>
                      <p className="text-sm text-foreground">{selectedProspect?.company}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Poste
                      </label>
                      <p className="text-sm text-foreground">{selectedProspect?.position}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Email
                      </label>
                      <p className="text-sm text-foreground">{selectedProspect?.email}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Téléphone
                      </label>
                      <p className="text-sm text-foreground">{selectedProspect?.phone}</p>
                    </div>
                    <div>
                      <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Site Web
                      </label>
                      <p className="text-sm text-foreground">{selectedProspect?.website}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailPreview;