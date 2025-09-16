import React, { useState, useEffect } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import SequenceTimeline from './components/SequenceTimeline';
import RichTextEditor from './components/RichTextEditor';
import PlaceholderPanel from './components/PlaceholderPanel';
import EmailPreview from './components/EmailPreview';
import SubjectLineEditor from './components/SubjectLineEditor';

const EmailSequenceEditor = () => {
  const [sequences, setSequences] = useState([]);
  const [activeSequence, setActiveSequence] = useState(null);
  const [customFields, setCustomFields] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  // Mock sequences data
  const mockSequences = [
    {
      id: 1,
      name: "J0 - Email Initial",
      type: "initial",
      delay: "Immédiat",
      subject: "Bonjour {firstname}, collaboration {company} ?",
      content: `<p>Bonjour {firstname},</p>

<p>J'espère que ce message vous trouve en bonne santé.</p>

<p>Je me permets de vous contacter car j'ai remarqué le travail impressionnant que fait <strong>{company}</strong> dans le secteur. En tant que {position}, vous devez certainement faire face à des défis intéressants.</p>

<p>Nous avons développé une solution qui pourrait vous intéresser pour optimiser vos processus. Seriez-vous disponible pour un échange de 15 minutes cette semaine ?</p>

<p>Cordialement,<br>
L'équipe CampaignFlow</p>`,
      isActive: true,
      isDraft: false
    },
    {
      id: 2,
      name: "J+3 - Relance",
      type: "followup",
      delay: "3 jours après",
      subject: "Re: Collaboration {company}",
      content: `<p>Bonjour {firstname},</p>

<p>Je reviens vers vous concernant mon message précédent au sujet d'une potentielle collaboration avec {company}.</p>

<p>Je comprends que vous êtes certainement très occupé(e). Si le timing n'est pas idéal, n'hésitez pas à me dire quand serait plus approprié pour vous.</p>

<p>En attendant, voici un lien vers une étude de cas qui pourrait vous intéresser : <a href="#">Cas d'usage similaire</a></p>

<p>Belle journée,<br>
L'équipe CampaignFlow</p>`,
      isActive: true,
      isDraft: false
    },
    {
      id: 3,
      name: "J+7 - Dernière tentative",
      type: "followup",
      delay: "7 jours après",
      subject: "Dernière tentative - {company}",
      content: `<p>Bonjour {firstname},</p>

<p>C'est mon dernier message concernant la collaboration potentielle avec {company}.</p>

<p>Si ce n'est pas le bon moment ou si notre solution ne correspond pas à vos besoins actuels, pas de problème du tout.</p>

<p>Je vous souhaite beaucoup de succès dans vos projets futurs !</p>

<p>Cordialement,<br>
L'équipe CampaignFlow</p>`,
      isActive: false,
      isDraft: true
    }
  ];

  const mockSampleData = [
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
    }
  ];

  useEffect(() => {
    // Initialize with mock data
    setSequences(mockSequences);
    setActiveSequence(mockSequences?.[0]);
  }, []);

  const handleSequenceSelect = (sequence) => {
    setActiveSequence(sequence);
  };

  const handleAddSequence = () => {
    const newSequence = {
      id: Date.now(),
      name: `J+${sequences?.length * 3} - Nouvelle étape`,
      type: "followup",
      delay: `${sequences?.length * 3} jours après`,
      subject: "",
      content: "",
      isActive: false,
      isDraft: true
    };
    
    const updatedSequences = [...sequences, newSequence];
    setSequences(updatedSequences);
    setActiveSequence(newSequence);
  };

  const handleDeleteSequence = (sequenceId) => {
    if (sequences?.length <= 1) return; // Keep at least one sequence
    
    const updatedSequences = sequences?.filter(seq => seq?.id !== sequenceId);
    setSequences(updatedSequences);
    
    if (activeSequence?.id === sequenceId) {
      setActiveSequence(updatedSequences?.[0]);
    }
  };

  const handleReorderSequence = (fromIndex, toIndex) => {
    const updatedSequences = [...sequences];
    const [movedSequence] = updatedSequences?.splice(fromIndex, 1);
    updatedSequences?.splice(toIndex, 0, movedSequence);
    setSequences(updatedSequences);
  };

  const handleSubjectChange = (newSubject) => {
    if (!activeSequence) return;
    
    const updatedSequence = { ...activeSequence, subject: newSubject };
    setActiveSequence(updatedSequence);
    
    const updatedSequences = sequences?.map(seq => 
      seq?.id === activeSequence?.id ? updatedSequence : seq
    );
    setSequences(updatedSequences);
  };

  const handleContentChange = (newContent) => {
    if (!activeSequence) return;
    
    const updatedSequence = { ...activeSequence, content: newContent };
    setActiveSequence(updatedSequence);
    
    const updatedSequences = sequences?.map(seq => 
      seq?.id === activeSequence?.id ? updatedSequence : seq
    );
    setSequences(updatedSequences);
  };

  const handleInsertPlaceholder = (placeholder) => {
    // This would typically insert at cursor position in the editor
    console.log('Inserting placeholder:', placeholder);
  };

  const handleAddCustomField = (field) => {
    setCustomFields([...customFields, field]);
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSaving(false);
    setLastSaved(new Date());
  };

  const handlePreview = () => {
    window.location.href = '/email-preview';
  };

  const handleBackToCampaign = () => {
    window.location.href = '/campaign-dashboard';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              iconName="ArrowLeft"
              iconSize={16}
              onClick={handleBackToCampaign}
              className="text-muted-foreground hover:text-foreground"
            >
              Retour
            </Button>
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                Éditeur de Séquence Email
              </h1>
              <p className="text-sm text-muted-foreground">
                Créez et modifiez vos templates d'emails automatisés
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {lastSaved && (
              <span className="text-sm text-muted-foreground">
                Sauvegardé à {lastSaved?.toLocaleTimeString('fr-FR', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            )}
            
            <Button
              variant="outline"
              size="sm"
              iconName="Eye"
              iconSize={16}
              onClick={handlePreview}
            >
              Prévisualiser
            </Button>
            
            <Button
              variant="default"
              size="sm"
              iconName="Save"
              iconSize={16}
              loading={isSaving}
              onClick={handleSave}
            >
              Sauvegarder
            </Button>
          </div>
        </div>
      </div>
      {/* Main Content */}
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Left Panel - Sequence Timeline */}
        <SequenceTimeline
          sequences={sequences}
          activeSequence={activeSequence}
          onSequenceSelect={handleSequenceSelect}
          onAddSequence={handleAddSequence}
          onDeleteSequence={handleDeleteSequence}
          onReorderSequence={handleReorderSequence}
        />

        {/* Center Panel - Editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {activeSequence ? (
            <>
              {/* Subject Line Editor */}
              <div className="p-6 border-b border-border">
                <SubjectLineEditor
                  subject={activeSequence?.subject}
                  onSubjectChange={handleSubjectChange}
                  onInsertPlaceholder={handleInsertPlaceholder}
                />
              </div>

              {/* Content Editor */}
              <div className="flex-1 p-6 overflow-y-auto">
                <div className="mb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Icon name="Edit3" size={20} className="text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      Contenu de l'email
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Utilisez l'éditeur riche pour créer votre template email
                  </p>
                </div>

                <RichTextEditor
                  content={activeSequence?.content}
                  onChange={handleContentChange}
                  placeholder="Commencez à rédiger votre email..."
                  className="min-h-96"
                />
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Icon name="Mail" size={64} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  Sélectionnez une séquence
                </h3>
                <p className="text-sm text-muted-foreground">
                  Choisissez une séquence dans la timeline pour commencer l'édition
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - Placeholders */}
        <PlaceholderPanel
          onInsertPlaceholder={handleInsertPlaceholder}
          customFields={customFields}
          onAddCustomField={handleAddCustomField}
        />
      </div>
      {/* Bottom Panel - Preview */}
      {activeSequence && (
        <EmailPreview
          subject={activeSequence?.subject}
          content={activeSequence?.content}
          sampleData={mockSampleData}
          className="h-80"
        />
      )}
    </div>
  );
};

export default EmailSequenceEditor;