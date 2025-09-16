import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ className = '' }) => {
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const primaryNavItems = [
    { label: 'Tableau de Bord', path: '/campaign-dashboard', icon: 'BarChart3' },
    { label: 'Éditeur de Séquence', path: '/email-sequence-editor', icon: 'Mail' },
    { label: 'Aperçu Email', path: '/email-preview', icon: 'Eye' },
    { label: 'Gestion des Prospects', path: '/prospects-management', icon: 'Users' },
  ];

  const secondaryNavItems = [
    { label: 'Paramètres', path: '/campaign-settings', icon: 'Settings' },
  ];

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  const toggleMoreMenu = () => {
    setIsMoreMenuOpen(!isMoreMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 bg-card border-b border-border z-100 ${className}`}>
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo */}
        <div className="flex items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <Icon name="Zap" size={20} color="var(--color-primary-foreground)" />
            </div>
            <h1 className="text-xl font-semibold text-foreground">CampaignFlow</h1>
          </div>
        </div>

        {/* Primary Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {primaryNavItems?.map((item) => (
            <Button
              key={item?.path}
              variant="ghost"
              size="sm"
              onClick={() => handleNavigation(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={16}
              className="text-muted-foreground hover:text-foreground hover:bg-muted/50 px-3 py-2"
            >
              {item?.label}
            </Button>
          ))}
          
          {/* More Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMoreMenu}
              iconName="MoreHorizontal"
              iconSize={16}
              className="text-muted-foreground hover:text-foreground hover:bg-muted/50 px-3 py-2"
            >
              Plus
            </Button>
            
            {isMoreMenuOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-popover border border-border rounded-md shadow-floating z-200 animate-fade-in">
                <div className="py-1">
                  {secondaryNavItems?.map((item) => (
                    <button
                      key={item?.path}
                      onClick={() => {
                        handleNavigation(item?.path);
                        setIsMoreMenuOpen(false);
                      }}
                      className="flex items-center w-full px-3 py-2 text-sm text-popover-foreground hover:bg-muted/50 transition-colors"
                    >
                      <Icon name={item?.icon} size={16} className="mr-2" />
                      {item?.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleMoreMenu}
            iconName="Menu"
            iconSize={20}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* User Actions */}
        <div className="hidden md:flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="Bell"
            iconSize={16}
            className="text-muted-foreground hover:text-foreground"
          />
          <Button
            variant="ghost"
            size="sm"
            iconName="User"
            iconSize={16}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMoreMenuOpen && (
        <div className="md:hidden bg-card border-t border-border animate-slide-up">
          <div className="px-4 py-2 space-y-1">
            {[...primaryNavItems, ...secondaryNavItems]?.map((item) => (
              <button
                key={item?.path}
                onClick={() => {
                  handleNavigation(item?.path);
                  setIsMoreMenuOpen(false);
                }}
                className="flex items-center w-full px-3 py-2 text-sm text-foreground hover:bg-muted/50 rounded-md transition-colors"
              >
                <Icon name={item?.icon} size={16} className="mr-3" />
                {item?.label}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Overlay for mobile menu */}
      {isMoreMenuOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-50 md:hidden"
          onClick={() => setIsMoreMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;