"use client";

import Image from "next/image";
import { useWallet } from "@/lib/wallet-context";
import {
  Eye,
  EyeOff,
  Settings,
  Send,
  QrCode,
  History,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TokenList } from "@/components/wallet/token-list";

interface HomeScreenProps {
  onNavigate: (
    screen: "send" | "receive" | "history" | "settings" | "offramp" | "onramp"
  ) => void;
  onOpenSettings: () => void;
}

export function HomeScreen({ onNavigate, onOpenSettings }: HomeScreenProps) {
  const { user, totalBalance, isBalanceHidden, toggleBalanceVisibility } =
    useWallet();

  const formatBalance = (balance: number) => {
    if (isBalanceHidden) return "****";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(balance);
  };

  const changePercent = 0.05;
  const changeAmount = totalBalance * changePercent;

  return (
    <div className="px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#5B9BD5] overflow-hidden flex items-center justify-center">
            <Image
              src="/avatars/pixel-avatar.png"
              alt="Avatar"
              width={48}
              height={48}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
                target.parentElement!.innerHTML = `<span class="text-white font-bold text-lg">${user?.name?.charAt(0) || "E"}</span>`;
              }}
            />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">
              GM, {user?.name?.split(" ")[0] || "User"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {"What's up?........."}
            </p>
          </div>
        </div>
        <button
          onClick={onOpenSettings}
          className="p-2 rounded-full hover:bg-muted transition-colors"
          type="button"
          aria-label="Settings"
        >
          <Settings className="w-6 h-6 text-foreground" />
        </button>
      </div>

      {/* Balance Card */}
      <div className="relative rounded-2xl overflow-hidden mb-6">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4A90E2] to-[#00C9B7]" />
        <div className="relative p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-primary-foreground/80 text-sm">
              Total Balance
            </span>
            <button
              onClick={toggleBalanceVisibility}
              className="p-1 hover:bg-primary-foreground/10 rounded-full transition-colors"
              type="button"
              aria-label={isBalanceHidden ? "Show balance" : "Hide balance"}
            >
              {isBalanceHidden ? (
                <Eye className="w-5 h-5 text-primary-foreground/80" />
              ) : (
                <EyeOff className="w-5 h-5 text-primary-foreground/80" />
              )}
            </button>
          </div>
          <h2 className="text-4xl font-bold text-primary-foreground mb-2">
            {formatBalance(totalBalance)}
          </h2>
          <p className="text-sm text-primary-foreground/80">
            {isBalanceHidden ? (
              "****"
            ) : (
              <span className="text-green-300">
                {changeAmount > 0 ? "+" : ""}${changeAmount.toFixed(2)} (+
                {(changePercent * 100).toFixed(2)}%)
              </span>
            )}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-6">
        <Button
          onClick={() => onNavigate("send")}
          variant="outline"
          className="flex-1 h-16 flex-col gap-1 rounded-2xl bg-card hover:bg-muted"
        >
          <Send className="w-5 h-5" />
          <span className="text-xs">Send</span>
        </Button>
        <Button
          onClick={() => onNavigate("receive")}
          variant="outline"
          className="flex-1 h-16 flex-col gap-1 rounded-2xl bg-card hover:bg-muted"
        >
          <QrCode className="w-5 h-5" />
          <span className="text-xs">Receive</span>
        </Button>
        <Button
          onClick={() => onNavigate("history")}
          variant="outline"
          className="flex-1 h-16 flex-col gap-1 rounded-2xl bg-card hover:bg-muted"
        >
          <History className="w-5 h-5" />
          <span className="text-xs">History</span>
        </Button>
      </div>

      {/* Request ATM Card Banner */}
      <div className="bg-card rounded-2xl p-4 mb-6 flex items-center gap-4 border border-border">
        <div className="p-3 rounded-xl bg-muted">
          <CreditCard className="w-6 h-6 text-muted-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground">Request ATM Card</h3>
          <p className="text-sm text-muted-foreground">
            Get your Pulse debit card today
          </p>
        </div>
        <span className="text-xs text-muted-foreground px-3 py-1 rounded-full border border-border">
          coming soon
        </span>
      </div>

      {/* Assets Section */}
      <div>
        <h3 className="text-xl font-bold text-foreground mb-4">Assets</h3>
        <TokenList />
      </div>
    </div>
  );
}
