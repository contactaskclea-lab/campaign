import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginCard from './components/LoginCard';
import AuthenticationFlow from './components/AuthenticationFlow';
import PermissionsInfo from './components/PermissionsInfo';

const LoginPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);

  // Initialize authentication flow
  const { initiateGoogleAuth, isAuthenticating, checkExistingAuth } = AuthenticationFlow({
    onAuthSuccess: handleAuthSuccess,
    onAuthError: handleAuthError
  });

  useEffect(() => {
    // Check if user is already authenticated
    const existingUser = checkExistingAuth();
    if (existingUser) {
      // Redirect to dashboard if already authenticated
      navigate('/campaign-dashboard', { replace: true });
    }
  }, [navigate, checkExistingAuth]);

  function handleAuthSuccess(userData) {
    setError('');
    setIsLoading(false);
    
    // Store additional session data
    sessionStorage.setItem('campaignflow_session', JSON.stringify({
      loginTime: new Date()?.toISOString(),
      userAgent: navigator.userAgent,
      sessionId: `session_${Date.now()}_${Math.random()?.toString(36)?.substr(2, 9)}`
    }));

    // Navigate to dashboard
    navigate('/campaign-dashboard', { 
      replace: true,
      state: { 
        welcomeMessage: `Bienvenue, ${userData?.name}!`,
        isFirstLogin: !localStorage.getItem('campaignflow_returning_user')
      }
    });

    // Mark as returning user
    localStorage.setItem('campaignflow_returning_user', 'true');
  }

  function handleAuthError(errorMessage) {
    setError(errorMessage);
    setIsLoading(false);
  }

  const handleGoogleLogin = async () => {
    setError('');
    setIsLoading(true);
    
    try {
      await initiateGoogleAuth();
    } catch (err) {
      handleAuthError('Une erreur inattendue s\'est produite. Veuillez réessayer.');
    }
  };

  const togglePermissionsView = () => {
    setShowPermissions(!showPermissions);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
      <div className="relative min-h-screen flex flex-col">
        {/* Header */}
        <header className="w-full py-6 px-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">CF</span>
              </div>
              <span className="text-lg font-semibold text-foreground">CampaignFlow</span>
            </div>
            
            <button
              onClick={togglePermissionsView}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPermissions ? 'Connexion' : 'Autorisations'}
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-4xl mx-auto">
            {!showPermissions ? (
              <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-12">
                {/* Login Card */}
                <div className="w-full lg:w-auto flex-shrink-0">
                  <LoginCard
                    onGoogleLogin={handleGoogleLogin}
                    isLoading={isLoading || isAuthenticating}
                    error={error}
                  />
                </div>

                {/* Feature Highlights */}
                <div className="w-full lg:max-w-md space-y-6">
                  <div className="text-center lg:text-left">
                    <h2 className="text-2xl font-semibold text-foreground mb-3">
                      Automatisez vos campagnes email
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Gérez plusieurs campagnes email avec Google Sheets comme base de données. 
                      Séquences automatisées, suivi des réponses et désabonnements intégrés.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        title: "Intégration Google Sheets",
                        description: "Synchronisation automatique avec vos feuilles de calcul"
                      },
                      {
                        title: "Séquences multi-étapes",
                        description: "Emails de suivi automatiques basés sur les réponses"
                      },
                      {
                        title: "Suivi des performances",
                        description: "Tableau de bord en temps réel de vos campagnes"
                      }
                    ]?.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <div>
                          <h3 className="font-medium text-foreground text-sm">
                            {feature?.title}
                          </h3>
                          <p className="text-muted-foreground text-xs mt-1">
                            {feature?.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <PermissionsInfo />
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full py-6 px-4 border-t border-border">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-xs text-muted-foreground">
              © {new Date()?.getFullYear()} CampaignFlow. Tous droits réservés. 
              <span className="mx-2">•</span>
              Fait avec ❤️ pour les marketeurs français
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LoginPage;