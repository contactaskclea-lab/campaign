import React, { useState, useEffect } from 'react';

const AuthenticationFlow = ({ onAuthSuccess, onAuthError }) => {
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [authWindow, setAuthWindow] = useState(null);

  // Mock Google OAuth2 configuration
  const GOOGLE_CLIENT_ID = "mock-client-id-for-development";
  const REDIRECT_URI = `${window.location?.origin}/auth/callback`;
  const SCOPES = [
    'https://www.googleapis.com/auth/gmail.send',
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/userinfo.email',
    'https://www.googleapis.com/auth/userinfo.profile'
  ]?.join(' ');

  // Mock user data for development
  const mockUsers = [
    {
      id: "user_001",
      email: "marie.dubois@example.fr",
      name: "Marie Dubois",
      picture: "https://randomuser.me/api/portraits/women/32.jpg",
      accessToken: "mock_access_token_001",
      refreshToken: "mock_refresh_token_001"
    },
    {
      id: "user_002", 
      email: "pierre.martin@example.fr",
      name: "Pierre Martin",
      picture: "https://randomuser.me/api/portraits/men/45.jpg",
      accessToken: "mock_access_token_002",
      refreshToken: "mock_refresh_token_002"
    }
  ];

  useEffect(() => {
    // Listen for auth completion messages
    const handleMessage = (event) => {
      if (event?.origin !== window.location?.origin) return;
      
      if (event?.data?.type === 'GOOGLE_AUTH_SUCCESS') {
        handleAuthSuccess(event?.data?.user);
      } else if (event?.data?.type === 'GOOGLE_AUTH_ERROR') {
        handleAuthError(event?.data?.error);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const initiateGoogleAuth = () => {
    setIsAuthenticating(true);
    
    // In a real implementation, this would open Google's OAuth2 consent screen // For development, we'll simulate the flow with a mock popup
    const authUrl = `https://accounts.google.com/oauth/authorize?` +
      `client_id=${GOOGLE_CLIENT_ID}&` +
      `redirect_uri=${encodeURIComponent(REDIRECT_URI)}&` +
      `scope=${encodeURIComponent(SCOPES)}&` +
      `response_type=code&` +
      `access_type=offline&` +
      `prompt=consent`;

    // Simulate authentication with mock data
    setTimeout(() => {
      // Randomly select a mock user for demonstration
      const randomUser = mockUsers?.[Math.floor(Math.random() * mockUsers?.length)];
      
      // Simulate potential authentication errors (10% chance)
      if (Math.random() < 0.1) {
        handleAuthError("Échec de l'authentification. Veuillez réessayer.");
      } else {
        handleAuthSuccess(randomUser);
      }
    }, 2000);
  };

  const handleAuthSuccess = (userData) => {
    setIsAuthenticating(false);
    
    // Store authentication data
    localStorage.setItem('campaignflow_auth', JSON.stringify({
      user: userData,
      timestamp: Date.now(),
      expiresIn: 3600000 // 1 hour
    }));

    // Store user preferences
    localStorage.setItem('campaignflow_user_prefs', JSON.stringify({
      language: 'fr',
      timezone: 'Europe/Paris',
      dateFormat: 'DD/MM/YYYY',
      currency: 'EUR'
    }));

    onAuthSuccess(userData);
  };

  const handleAuthError = (error) => {
    setIsAuthenticating(false);
    
    // Clear any existing auth data
    localStorage.removeItem('campaignflow_auth');
    localStorage.removeItem('campaignflow_user_prefs');
    
    onAuthError(error);
  };

  const checkExistingAuth = () => {
    const authData = localStorage.getItem('campaignflow_auth');
    if (authData) {
      try {
        const parsed = JSON.parse(authData);
        const isExpired = Date.now() - parsed?.timestamp > parsed?.expiresIn;
        
        if (!isExpired && parsed?.user) {
          return parsed?.user;
        } else {
          // Clean up expired auth
          localStorage.removeItem('campaignflow_auth');
        }
      } catch (error) {
        localStorage.removeItem('campaignflow_auth');
      }
    }
    return null;
  };

  return {
    initiateGoogleAuth,
    isAuthenticating,
    checkExistingAuth
  };
};

export default AuthenticationFlow;