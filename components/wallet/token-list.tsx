"use client";

import { useWallet } from "@/lib/wallet-context";
import { TokenIcon } from "@/components/wallet/token-icon";

export function TokenList() {
  const { tokens, isBalanceHidden } = useWallet();

  const formatAmount = (amount: number) => {
    if (isBalanceHidden) return "****";
    return amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  const formatUSD = (amount: number) => {
    if (isBalanceHidden) return "****";
    return `$${amount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  };

  return (
    <div className="space-y-3">
      {tokens.map((token) => (
        <div
          key={token.id}
          className="flex items-center gap-3 p-4 bg-card rounded-2xl border border-border"
        >
          <TokenIcon symbol={token.icon} size={44} />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-foreground">{token.symbol}</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              ${token.price.toFixed(2)}{" "}
              <span
                className={
                  token.change24h >= 0 ? "text-green-500" : "text-red-500"
                }
              >
                {token.change24h >= 0 ? "+" : ""}
                {(token.change24h * 100).toFixed(2)}%
              </span>
            </p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-foreground">
              {formatAmount(token.balance)}
            </p>
            <p className="text-sm text-muted-foreground">
              {formatUSD(token.usdValue)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
