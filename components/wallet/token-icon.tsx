"use client";

interface TokenIconProps {
  symbol: string;
  size?: number;
  className?: string;
}

const tokenColors: Record<string, { bg: string; text: string }> = {
  polkadot: { bg: "#E6007A", text: "white" },
  dot: { bg: "#E6007A", text: "white" },
  hydradx: { bg: "#FC408C", text: "white" },
  hdx: { bg: "#FC408C", text: "white" },
  usdc: { bg: "#2775CA", text: "white" },
  usdt: { bg: "#26A17B", text: "white" },
  dai: { bg: "#F5AC37", text: "white" },
  eth: { bg: "#627EEA", text: "white" },
  btc: { bg: "#F7931A", text: "white" },
  lisk: { bg: "#0D4EA0", text: "white" },
  reef: { bg: "#A93185", text: "white" },
  aptos: { bg: "#000000", text: "white" },
  base: { bg: "#0052FF", text: "white" },
  arbitrum: { bg: "#2D374B", text: "white" },
};

export function TokenIcon({
  symbol,
  size = 40,
  className = "",
}: TokenIconProps) {
  const normalizedSymbol = symbol.toLowerCase();
  const colors = tokenColors[normalizedSymbol] || {
    bg: "#6B7280",
    text: "white",
  };

  // Special icons for known tokens
  const renderIcon = () => {
    switch (normalizedSymbol) {
      case "polkadot":
      case "dot":
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <circle cx="20" cy="20" r="20" fill={colors.bg} />
            <g transform="translate(8, 8) scale(0.6)">
              <circle cx="20" cy="4" r="4" fill="white" />
              <circle cx="20" cy="36" r="4" fill="white" />
              <circle cx="6" cy="12" r="4" fill="white" />
              <circle cx="34" cy="12" r="4" fill="white" />
              <circle cx="6" cy="28" r="4" fill="white" />
              <circle cx="34" cy="28" r="4" fill="white" />
              <circle cx="20" cy="20" r="6" fill="white" />
            </g>
          </svg>
        );

      case "hydradx":
      case "hdx":
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <circle cx="20" cy="20" r="20" fill={colors.bg} />
            <text
              x="20"
              y="26"
              textAnchor="middle"
              fill="white"
              fontSize="14"
              fontWeight="bold"
            >
              HDX
            </text>
          </svg>
        );

      case "usdc":
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <circle cx="20" cy="20" r="20" fill={colors.bg} />
            <text
              x="20"
              y="26"
              textAnchor="middle"
              fill="white"
              fontSize="16"
              fontWeight="bold"
            >
              $
            </text>
          </svg>
        );

      case "usdt":
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <circle cx="20" cy="20" r="20" fill={colors.bg} />
            <text
              x="20"
              y="26"
              textAnchor="middle"
              fill="white"
              fontSize="18"
              fontWeight="bold"
            >
              T
            </text>
          </svg>
        );

      case "dai":
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <circle cx="20" cy="20" r="20" fill={colors.bg} />
            <text
              x="20"
              y="26"
              textAnchor="middle"
              fill="white"
              fontSize="16"
              fontWeight="bold"
            >
              D
            </text>
          </svg>
        );

      case "eth":
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <circle cx="20" cy="20" r="20" fill={colors.bg} />
            <path
              d="M20 6 L28 20 L20 26 L12 20 Z"
              fill="white"
              fillOpacity="0.6"
            />
            <path
              d="M20 26 L28 20 L20 34 L12 20 Z"
              fill="white"
              fillOpacity="0.9"
            />
          </svg>
        );

      default:
        return (
          <svg viewBox="0 0 40 40" className="w-full h-full">
            <circle cx="20" cy="20" r="20" fill={colors.bg} />
            <text
              x="20"
              y="26"
              textAnchor="middle"
              fill={colors.text}
              fontSize="14"
              fontWeight="bold"
            >
              {symbol.substring(0, 2).toUpperCase()}
            </text>
          </svg>
        );
    }
  };

  return (
    <div
      className={`rounded-full overflow-hidden flex-shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      {renderIcon()}
    </div>
  );
}
