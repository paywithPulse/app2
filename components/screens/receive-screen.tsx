"use client";

import { useState } from "react";
import { ChevronLeft, Copy, Check, ChevronDown, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWallet } from "@/lib/wallet-context";
import { TokenIcon } from "@/components/wallet/token-icon";
import { motion } from "framer-motion";

interface ReceiveScreenProps {
  onBack: () => void;
}

const networks = [
  { id: "ethereum", name: "Ethereum", address: "0xF18D...4746" },
  { id: "polygon", name: "Polygon", address: "0xF18D...4746" },
  { id: "arbitrum", name: "Arbitrum", address: "0xF18D...4746" },
  { id: "base", name: "Base", address: "0xF18D...4746" },
  { id: "polkadot", name: "Polkadot", address: "14G4h...kK2" },
  { id: "lisk", name: "Lisk", address: "0xF18D...4746" },
];

export function ReceiveScreen({ onBack }: ReceiveScreenProps) {
  const { user } = useWallet();
  const [selectedNetwork, setSelectedNetwork] = useState(networks[0]);
  const [showNetworkSelector, setShowNetworkSelector] = useState(false);
  const [copied, setCopied] = useState(false);

  const fullAddress = "0xF18D7c8e4a2b1f9E3D5C6A0B7d8E9F1A2B3C4746";

  const handleCopy = () => {
    navigator.clipboard.writeText(fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "My Pulse Wallet Address",
        text: `Send me crypto on ${selectedNetwork.name}: ${fullAddress}`,
      });
    } else {
      handleCopy();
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
        <h1 className="text-xl font-semibold">Receive</h1>
      </div>

      <div className="p-6 flex flex-col items-center">
        {/* Network Selector */}
        <button
          onClick={() => setShowNetworkSelector(true)}
          className="flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-border mb-8"
          type="button"
        >
          <TokenIcon symbol={selectedNetwork.id} size={24} />
          <span className="font-medium">{selectedNetwork.name}</span>
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* QR Code */}
        <div className="bg-card p-6 rounded-3xl border border-border mb-6">
          <div className="w-48 h-48 bg-foreground rounded-2xl flex items-center justify-center">
            {/* Simplified QR Code Pattern */}
            <svg viewBox="0 0 100 100" className="w-full h-full p-2">
              <rect width="100" height="100" fill="white" />
              {/* Corner squares */}
              <rect x="5" y="5" width="25" height="25" fill="black" />
              <rect x="8" y="8" width="19" height="19" fill="white" />
              <rect x="11" y="11" width="13" height="13" fill="black" />

              <rect x="70" y="5" width="25" height="25" fill="black" />
              <rect x="73" y="8" width="19" height="19" fill="white" />
              <rect x="76" y="11" width="13" height="13" fill="black" />

              <rect x="5" y="70" width="25" height="25" fill="black" />
              <rect x="8" y="73" width="19" height="19" fill="white" />
              <rect x="11" y="76" width="13" height="13" fill="black" />

              {/* Data pattern */}
              <rect x="35" y="5" width="5" height="5" fill="black" />
              <rect x="45" y="5" width="5" height="5" fill="black" />
              <rect x="55" y="5" width="5" height="5" fill="black" />
              <rect x="35" y="15" width="5" height="5" fill="black" />
              <rect x="50" y="15" width="5" height="5" fill="black" />
              <rect x="35" y="25" width="5" height="5" fill="black" />
              <rect x="45" y="25" width="5" height="5" fill="black" />
              <rect x="60" y="25" width="5" height="5" fill="black" />

              <rect x="5" y="35" width="5" height="5" fill="black" />
              <rect x="15" y="35" width="5" height="5" fill="black" />
              <rect x="25" y="35" width="5" height="5" fill="black" />
              <rect x="40" y="35" width="5" height="5" fill="black" />
              <rect x="55" y="35" width="5" height="5" fill="black" />
              <rect x="70" y="35" width="5" height="5" fill="black" />
              <rect x="85" y="35" width="5" height="5" fill="black" />

              <rect x="5" y="45" width="5" height="5" fill="black" />
              <rect x="20" y="45" width="5" height="5" fill="black" />
              <rect x="35" y="45" width="5" height="5" fill="black" />
              <rect x="50" y="45" width="5" height="5" fill="black" />
              <rect x="65" y="45" width="5" height="5" fill="black" />
              <rect x="80" y="45" width="5" height="5" fill="black" />

              <rect x="10" y="55" width="5" height="5" fill="black" />
              <rect x="25" y="55" width="5" height="5" fill="black" />
              <rect x="40" y="55" width="5" height="5" fill="black" />
              <rect x="55" y="55" width="5" height="5" fill="black" />
              <rect x="75" y="55" width="5" height="5" fill="black" />
              <rect x="90" y="55" width="5" height="5" fill="black" />

              <rect x="35" y="70" width="5" height="5" fill="black" />
              <rect x="50" y="70" width="5" height="5" fill="black" />
              <rect x="65" y="70" width="5" height="5" fill="black" />
              <rect x="80" y="70" width="5" height="5" fill="black" />

              <rect x="40" y="80" width="5" height="5" fill="black" />
              <rect x="55" y="80" width="5" height="5" fill="black" />
              <rect x="70" y="80" width="5" height="5" fill="black" />
              <rect x="85" y="80" width="5" height="5" fill="black" />

              <rect x="35" y="90" width="5" height="5" fill="black" />
              <rect x="50" y="90" width="5" height="5" fill="black" />
              <rect x="65" y="90" width="5" height="5" fill="black" />
              <rect x="80" y="90" width="5" height="5" fill="black" />
            </svg>
          </div>
        </div>

        {/* Wallet Info */}
        <div className="text-center mb-6">
          <p className="text-lg font-semibold text-foreground mb-1">
            {user?.name || "My Wallet"}
          </p>
          <p className="text-sm text-muted-foreground">
            Send only {selectedNetwork.name} assets to this address
          </p>
        </div>

        {/* Address */}
        <div className="w-full bg-card rounded-2xl p-4 border border-border mb-6">
          <p className="text-center font-mono text-sm text-foreground break-all">
            {fullAddress}
          </p>
        </div>

        {/* Actions */}
        <div className="w-full space-y-3">
          <Button
            onClick={handleCopy}
            className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
          >
            {copied ? (
              <>
                <Check className="w-5 h-5 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-5 h-5 mr-2" />
                Copy Address
              </>
            )}
          </Button>
          <Button
            onClick={handleShare}
            variant="outline"
            className="w-full h-14 rounded-xl font-semibold bg-transparent"
          >
            <Share2 className="w-5 h-5 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Network Selector Modal */}
      {showNetworkSelector && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="w-full bg-card rounded-t-3xl p-6"
          >
            <h3 className="text-xl font-bold mb-4">Select Network</h3>
            <div className="space-y-2">
              {networks.map((network) => (
                <button
                  key={network.id}
                  onClick={() => {
                    setSelectedNetwork(network);
                    setShowNetworkSelector(false);
                  }}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl hover:bg-muted ${
                    selectedNetwork.id === network.id ? "bg-muted" : ""
                  }`}
                  type="button"
                >
                  <TokenIcon symbol={network.id} size={40} />
                  <span className="font-medium">{network.name}</span>
                  {selectedNetwork.id === network.id && (
                    <Check className="w-5 h-5 text-primary ml-auto" />
                  )}
                </button>
              ))}
            </div>
            <Button
              onClick={() => setShowNetworkSelector(false)}
              variant="outline"
              className="w-full mt-4 h-12 rounded-xl"
            >
              Cancel
            </Button>
          </motion.div>
        </div>
      )}
    </div>
  );
}
