import React, { useState } from 'react';
import { Screen, Walker } from './types';
import { AuthScreens } from './screens/Auth';
import { OnboardingScreens } from './screens/Onboarding';
import { OwnerFlow } from './screens/OwnerFlow';
import { BookingScreens } from './screens/Booking';
import { ActiveWalkScreens } from './screens/ActiveWalk';
import { SettingsScreens } from './screens/Settings';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.ROLE_SELECTION);
  const [selectedWalker, setSelectedWalker] = useState<Walker | null>(null);

  const navigate = (screen: Screen) => {
    // Basic navigation logic
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const renderScreen = () => {
    // Auth Flow
    if ([Screen.ROLE_SELECTION, Screen.LOGIN, Screen.SIGNUP, Screen.FORGOT_PASSWORD].includes(currentScreen)) {
      return <AuthScreens onNavigate={navigate} screen={currentScreen} />;
    }

    // Onboarding Flow
    if ([Screen.PROFILE_SETUP, Screen.VERIFY_IDENTITY, Screen.VERIFICATION_PENDING].includes(currentScreen)) {
      return <OnboardingScreens onNavigate={navigate} screen={currentScreen} />;
    }

    // Main Owner Flow
    if ([Screen.OWNER_DASHBOARD, Screen.ADD_DOG].includes(currentScreen)) {
      return <OwnerFlow onNavigate={navigate} screen={currentScreen} />;
    }

    // Booking Flow
    if ([Screen.SELECT_DOG, Screen.WALK_DETAILS, Screen.FIND_WALKER, Screen.WALKER_PROFILE, Screen.CONFIRMATION].includes(currentScreen)) {
      return <BookingScreens onNavigate={navigate} screen={currentScreen} selectedWalker={selectedWalker} setSelectedWalker={setSelectedWalker} />;
    }

    // Active Walk & Payment
    if ([Screen.WALK_IN_PROGRESS, Screen.STORY_OF_WALK, Screen.PAYMENT].includes(currentScreen)) {
      return <ActiveWalkScreens onNavigate={navigate} screen={currentScreen} />;
    }

    // Settings & Inbox
    if ([Screen.SETTINGS, Screen.INBOX].includes(currentScreen)) {
      return <SettingsScreens onNavigate={navigate} screen={currentScreen} />;
    }

    return <div>Screen not found</div>;
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white min-h-screen shadow-2xl overflow-hidden relative">
      {renderScreen()}
    </div>
  );
};

export default App;