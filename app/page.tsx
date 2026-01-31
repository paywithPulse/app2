"use client";

import { useState, useEffect } from "react";
import { WalletProvider, useWallet } from "@/lib/wallet-context";
import { SplashScreen } from "@/components/onboarding/splash-screen";
import { OnboardingSlides } from "@/components/onboarding/onboarding-slides";
import { CreateWallet } from "@/components/onboarding/create-wallet";
import { AppShell } from "@/components/app-shell";
import { HomeScreen } from "@/components/screens/home-screen";
import { ConvertScreen } from "@/components/screens/convert-screen";
import { CardScreen } from "@/components/screens/card-screen";
import { SavingsScreen } from "@/components/screens/savings-screen";
import { SendScreen } from "@/components/screens/send-screen";
import { ReceiveScreen } from "@/components/screens/receive-screen";
import { HistoryScreen } from "@/components/screens/history-screen";
import { SettingsScreen } from "@/components/screens/settings-screen";

type AppView =
  | "splash"
  | "onboarding"
  | "create-wallet"
  | "home"
  | "convert"
  | "card"
  | "savings"
  | "send"
  | "receive"
  | "history"
  | "settings";

type TabView = "home" | "convert" | "card" | "savings";

function PulseApp() {
  const [view, setView] = useState<AppView>("splash");
  const [activeTab, setActiveTab] = useState<TabView>("home");
  const { isInitialized, hasCompletedOnboarding } = useWallet();

  useEffect(() => {
    if (view === "splash") {
      const timer = setTimeout(() => {
        if (hasCompletedOnboarding) {
          setView("home");
        } else {
          setView("onboarding");
        }
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [view, hasCompletedOnboarding]);

  // Handle splash screen
  if (view === "splash") {
    return <SplashScreen />;
  }

  // Handle onboarding flow
  if (view === "onboarding") {
    return <OnboardingSlides onComplete={() => setView("create-wallet")} />;
  }

  // Handle wallet creation
  if (view === "create-wallet") {
    return <CreateWallet onComplete={() => setView("home")} />;
  }

  // Handle settings screen
  if (view === "settings") {
    return <SettingsScreen onBack={() => setView("home")} />;
  }

  // Handle send screen
  if (view === "send") {
    return <SendScreen onBack={() => setView("home")} />;
  }

  // Handle receive screen
  if (view === "receive") {
    return <ReceiveScreen onBack={() => setView("home")} />;
  }

  // Handle history screen
  if (view === "history") {
    return <HistoryScreen onBack={() => setView("home")} />;
  }

  // Main app with bottom navigation
  const handleTabChange = (tab: TabView) => {
    setActiveTab(tab);
    setView(tab);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case "home":
        return (
          <HomeScreen
            onSend={() => setView("send")}
            onReceive={() => setView("receive")}
            onHistory={() => setView("history")}
            onSettings={() => setView("settings")}
          />
        );
      case "convert":
        return <ConvertScreen />;
      case "card":
        return <CardScreen />;
      case "savings":
        return <SavingsScreen />;
      default:
        return (
          <HomeScreen
            onSend={() => setView("send")}
            onReceive={() => setView("receive")}
            onHistory={() => setView("history")}
            onSettings={() => setView("settings")}
          />
        );
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={handleTabChange}>
      {renderScreen()}
    </AppShell>
  );
}

export default function Page() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-full max-w-[390px] h-screen max-h-[844px] bg-background overflow-hidden relative shadow-2xl rounded-[2.5rem] border border-border">
          <PulseApp />
        </div>
      </div>
    </WalletProvider>
  );
}
