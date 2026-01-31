"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Home, ArrowLeftRight, CreditCard, PiggyBank } from "lucide-react";
import { HomeScreen } from "@/components/screens/home-screen";
import { ConvertScreen } from "@/components/screens/convert-screen";
import { CardScreen } from "@/components/screens/card-screen";
import { SavingsScreen } from "@/components/screens/savings-screen";
import { SendScreen } from "@/components/screens/send-screen";
import { ReceiveScreen } from "@/components/screens/receive-screen";
import { HistoryScreen } from "@/components/screens/history-screen";
import { SettingsScreen } from "@/components/screens/settings-screen";

type Tab = "home" | "convert" | "card" | "savings";
type Screen =
  | "main"
  | "send"
  | "receive"
  | "history"
  | "settings"
  | "offramp"
  | "onramp";

const tabs = [
  { id: "home" as Tab, label: "Home", icon: Home },
  { id: "convert" as Tab, label: "Convert", icon: ArrowLeftRight },
  { id: "card" as Tab, label: "Card", icon: CreditCard },
  { id: "savings" as Tab, label: "Savings", icon: PiggyBank },
];

export function AppShell() {
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [activeScreen, setActiveScreen] = useState<Screen>("main");

  const navigateTo = (screen: Screen) => {
    setActiveScreen(screen);
  };

  const goBack = () => {
    setActiveScreen("main");
  };

  const renderScreen = () => {
    if (activeScreen !== "main") {
      switch (activeScreen) {
        case "send":
          return <SendScreen onBack={goBack} />;
        case "receive":
          return <ReceiveScreen onBack={goBack} />;
        case "history":
          return <HistoryScreen onBack={goBack} />;
        case "settings":
          return <SettingsScreen onBack={goBack} />;
        default:
          break;
      }
    }

    switch (activeTab) {
      case "home":
        return (
          <HomeScreen
            onNavigate={navigateTo}
            onOpenSettings={() => navigateTo("settings")}
          />
        );
      case "convert":
        return <ConvertScreen />;
      case "card":
        return <CardScreen />;
      case "savings":
        return <SavingsScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeTab}-${activeScreen}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="flex-1 overflow-auto pb-24"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {activeScreen === "main" && (
        <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-area-inset-bottom">
          <div className="flex items-center justify-around py-2 px-4 max-w-lg mx-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center py-2 px-4 rounded-xl transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  type="button"
                >
                  <div className="relative">
                    <Icon className="w-6 h-6" />
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                      />
                    )}
                  </div>
                  <span className="text-xs mt-1">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
