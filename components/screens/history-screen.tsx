"use client";

import { ChevronLeft, ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react";
import { useWallet } from "@/lib/wallet-context";
import { TokenIcon } from "@/components/wallet/token-icon";

interface HistoryScreenProps {
  onBack: () => void;
}

// Sample transactions for demo
const sampleTransactions = [
  {
    id: "1",
    type: "send" as const,
    amount: 1250,
    token: "USDC",
    toAddress: "0xF18D...4746",
    status: "succeeded" as const,
    date: new Date(Date.now() - 1000 * 60 * 30),
    hash: "0xc57439ce...f6aec0e1e",
    network: "Lisk -> Ethereum",
  },
  {
    id: "2",
    type: "receive" as const,
    amount: 500,
    token: "USDT",
    fromAddress: "0xA23B...9821",
    status: "succeeded" as const,
    date: new Date(Date.now() - 1000 * 60 * 60 * 2),
    hash: "0x8f29ab12...3d4e5f6a",
    network: "Polygon",
  },
  {
    id: "3",
    type: "swap" as const,
    amount: 100,
    token: "DOT",
    status: "succeeded" as const,
    date: new Date(Date.now() - 1000 * 60 * 60 * 24),
    hash: "0x1a2b3c4d...5e6f7g8h",
    network: "Polkadot",
  },
  {
    id: "4",
    type: "offramp" as const,
    amount: 30,
    token: "USDT",
    status: "succeeded" as const,
    date: new Date(Date.now() - 1000 * 60 * 60 * 48),
    hash: "0x9i8j7k6l...5m4n3o2p",
    network: "Off-Ramp to NGN",
  },
];

export function HistoryScreen({ onBack }: HistoryScreenProps) {
  const { transactions } = useWallet();
  const allTransactions = [...transactions, ...sampleTransactions];

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "send":
        return <ArrowUpRight className="w-5 h-5 text-red-500" />;
      case "receive":
        return <ArrowDownLeft className="w-5 h-5 text-green-500" />;
      case "swap":
      case "offramp":
        return <RefreshCw className="w-5 h-5 text-primary" />;
      default:
        return <RefreshCw className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "send":
        return "Sent";
      case "receive":
        return "Received";
      case "swap":
        return "Swapped";
      case "offramp":
        return "Off-Ramp";
      default:
        return type;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 border-b border-border">
        <button
          onClick={onBack}
          className="p-2 rounded-full hover:bg-muted"
          type="button"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold">Transaction History</h1>
      </div>

      <div className="p-4">
        {allTransactions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No transactions yet
            </h3>
            <p className="text-muted-foreground">
              Your transaction history will appear here
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {allTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center gap-3 p-4 bg-card rounded-2xl border border-border"
              >
                <div className="relative">
                  <TokenIcon symbol={tx.token.toLowerCase()} size={44} />
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center">
                    {getIcon(tx.type)}
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-foreground">
                      {getTypeLabel(tx.type)}
                    </h4>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        tx.status === "succeeded"
                          ? "bg-green-100 text-green-700"
                          : tx.status === "pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {tx.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{tx.network}</p>
                </div>
                <div className="text-right">
                  <p
                    className={`font-semibold ${
                      tx.type === "receive" ? "text-green-500" : "text-foreground"
                    }`}
                  >
                    {tx.type === "receive" ? "+" : "-"}
                    {tx.amount} {tx.token}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(tx.date)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
