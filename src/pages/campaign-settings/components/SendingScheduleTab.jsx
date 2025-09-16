import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const SendingScheduleTab = ({ 
  formData, 
  onFormChange, 
  errors 
}) => {
  const handleInputChange = (field, value) => {
    onFormChange(field, value);
  };

  const handleCheckboxChange = (field, checked) => {
    onFormChange(field, checked);
  };

  const timeOptions = [];
  for (let hour = 8; hour <= 18; hour++) {
    for (let minute = 0; minute < 60; minute += 30) {
      const timeString = `${hour?.toString()?.padStart(2, '0')}:${minute?.toString()?.padStart(2, '0')}`;
      timeOptions?.push({
        value: timeString,
        label: timeString
      });
    }
  }

  const timezoneOptions = [
    { value: 'Europe/Paris', label: 'Europe/Paris (CET/CEST)' },
    { value: 'Europe/London', label: 'Europe/London (GMT/BST)' },
    { value: 'Europe/Berlin', label: 'Europe/Berlin (CET/CEST)' },
    { value: 'Europe/Madrid', label: 'Europe/Madrid (CET/CEST)' },
    { value: 'Europe/Rome', label: 'Europe/Rome (CET/CEST)' }
  ];

  const delayUnitOptions = [
    { value: 'hours', label: 'Heures' },
    { value: 'days', label: 'Jours' },
    { value: 'weeks', label: 'Semaines' }
  ];

  return (
    <div className="space-y-6">
      {/* Time Window Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Clock" size={18} className="text-primary" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Fenêtre d'Envoi</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Select
            label="Heure de Début"
            options={timeOptions}
            value={formData?.sendingWindow?.startTime}
            onChange={(value) => handleInputChange('sendingWindow', { ...formData?.sendingWindow, startTime: value })}
            error={errors?.startTime}
            description="Première heure d'envoi autorisée"
            searchable
          />
          
          <Select
            label="Heure de Fin"
            options={timeOptions}
            value={formData?.sendingWindow?.endTime}
            onChange={(value) => handleInputChange('sendingWindow', { ...formData?.sendingWindow, endTime: value })}
            error={errors?.endTime}
            description="Dernière heure d'envoi autorisée"
            searchable
          />
          
          <Select
            label="Fuseau Horaire"
            options={timezoneOptions}
            value={formData?.sendingWindow?.timezone}
            onChange={(value) => handleInputChange('sendingWindow', { ...formData?.sendingWindow, timezone: value })}
            description="Fuseau horaire de référence"
          />
        </div>

        <div className="mt-6 space-y-4">
          <Checkbox
            label="Jours Ouvrables Uniquement"
            description="Envoyer les emails uniquement du lundi au vendredi"
            checked={formData?.workdaysOnly}
            onChange={(e) => handleCheckboxChange('workdaysOnly', e?.target?.checked)}
          />
          
          <Checkbox
            label="Respecter les Jours Fériés"
            description="Éviter l'envoi pendant les jours fériés français"
            checked={formData?.respectHolidays}
            onChange={(e) => handleCheckboxChange('respectHolidays', e?.target?.checked)}
          />
        </div>
      </div>
      {/* Throttling Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Gauge" size={18} className="text-warning" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Contrôle du Débit</h3>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Input
            label="Emails par Heure"
            type="number"
            min="1"
            max="100"
            placeholder="Ex: 50"
            value={formData?.throttling?.emailsPerHour}
            onChange={(e) => handleInputChange('throttling', { ...formData?.throttling, emailsPerHour: parseInt(e?.target?.value) || 0 })}
            error={errors?.emailsPerHour}
            description="Limite d'emails envoyés par heure"
          />
          
          <Input
            label="Emails par Jour"
            type="number"
            min="1"
            max="500"
            placeholder="Ex: 200"
            value={formData?.throttling?.emailsPerDay}
            onChange={(e) => handleInputChange('throttling', { ...formData?.throttling, emailsPerDay: parseInt(e?.target?.value) || 0 })}
            error={errors?.emailsPerDay}
            description="Limite d'emails envoyés par jour"
          />
        </div>

        <div className="mt-4 p-4 bg-muted/30 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-muted-foreground mt-0.5 flex-shrink-0" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium mb-1">Recommandations de débit :</p>
              <ul className="space-y-1 text-xs">
                <li>• Nouveau compte Gmail : 50 emails/jour maximum</li>
                <li>• Compte établi : 200-500 emails/jour</li>
                <li>• Respecter un ratio de 10-20 emails/heure</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Sequence Delays Section */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Timer" size={18} className="text-accent" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Délais Entre Séquences</h3>
        </div>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Input
              label="Délai Initial (J0 → J1)"
              type="number"
              min="1"
              placeholder="Ex: 3"
              value={formData?.sequenceDelays?.initialDelay}
              onChange={(e) => handleInputChange('sequenceDelays', { ...formData?.sequenceDelays, initialDelay: parseInt(e?.target?.value) || 0 })}
              description="Délai après le premier email"
            />
            
            <Select
              label="Unité de Temps"
              options={delayUnitOptions}
              value={formData?.sequenceDelays?.initialUnit}
              onChange={(value) => handleInputChange('sequenceDelays', { ...formData?.sequenceDelays, initialUnit: value })}
            />
            
            <div className="flex items-end">
              <div className="text-sm text-muted-foreground bg-muted/30 px-3 py-2 rounded-md">
                = {formData?.sequenceDelays?.initialDelay} {formData?.sequenceDelays?.initialUnit === 'days' ? 'jour(s)' : formData?.sequenceDelays?.initialUnit === 'hours' ? 'heure(s)' : 'semaine(s)'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Input
              label="Délai de Relance"
              type="number"
              min="1"
              placeholder="Ex: 7"
              value={formData?.sequenceDelays?.followUpDelay}
              onChange={(e) => handleInputChange('sequenceDelays', { ...formData?.sequenceDelays, followUpDelay: parseInt(e?.target?.value) || 0 })}
              description="Délai entre les relances"
            />
            
            <Select
              label="Unité de Temps"
              options={delayUnitOptions}
              value={formData?.sequenceDelays?.followUpUnit}
              onChange={(value) => handleInputChange('sequenceDelays', { ...formData?.sequenceDelays, followUpUnit: value })}
            />
            
            <div className="flex items-end">
              <div className="text-sm text-muted-foreground bg-muted/30 px-3 py-2 rounded-md">
                = {formData?.sequenceDelays?.followUpDelay} {formData?.sequenceDelays?.followUpUnit === 'days' ? 'jour(s)' : formData?.sequenceDelays?.followUpUnit === 'hours' ? 'heure(s)' : 'semaine(s)'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SendingScheduleTab;