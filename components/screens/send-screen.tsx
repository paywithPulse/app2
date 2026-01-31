"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronDown, QrCode, Check, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWallet, type Token } from "@/lib/wallet-context";
import { TokenIcon } from "@/components/wallet/token-icon";

interface SendScreenProps {
  onBack: () => void;
}

type Step = "select-token" | "enter-details" | "confirm" | "success";

const chains = [
  { id: "ethereum", name: "Ethereum", icon: "eth" },
  { id: "polygon", name: "Polygon", icon: "polygon" },
  { id: "arbitrum", name: "Arbitrum", icon: "arbitrum" },
  { id: "base", name: "Base", icon: "base" },
  { id: "polkadot", name: "Polkadot", icon: "polkadot" },
  { id: "lisk", name: "Lisk", icon: "lisk" },
];

export function SendScreen({ onBack }: SendScreenProps) {
  const { tokens, addTransaction } = useWallet();
  const [step, setStep] = useState<Step>("select-token");
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [selectedChain, setSelectedChain] = useState(chains[0]);
  const [destinationChain, setDestinationChain] = useState(chains[0]);
  const [showChainSelector, setShowChainSelector] = useState(false);
  const [showDestChainSelector, setShowDestChainSelector] = useState(false);
  const [amount, setAmount] = useState("");
  const [address, setAddress] = useState("");
  const [showTokenSelector, setShowTokenSelector] = useState(false);

  const handleSelectToken = (token: Token) => {
    setSelectedToken(token);
    setShowTokenSelector(false);
    setStep("enter-details");
  };

  const handleConfirm = () => {
    setStep("confirm");
  };

  const handleSend = () => {
    if (selectedToken) {
      addTransaction({
        id: Date.now().toString(),
        type: "send",
        amount: Number.parseFloat(amount),
        token: selectedToken.symbol,
        toAddress: address,
        status: "succeeded",
        date: new Date(),
        hash: `0x${Math.random().toString(16).slice(2, 10)}...${Math.random().toString(16).slice(2, 6)}`,
        network: `${selectedChain.name} -> ${destinationChain.name}`,
      });
      setStep("success");
    }
  };

  const renderStep = () => {
    switch (step) {
      case "select-token":
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <h2 className="text-xl font-bold text-foreground mb-4">
              Select Token to Send
            </h2>
            <div className="space-y-3">
              {tokens.map((token) => (
                <button
                  key={token.id}
                  onClick={() => handleSelectToken(token)}
                  className="w-full flex items-center gap-3 p-4 bg-card rounded-2xl border border-border hover:border-primary transition-colors text-left"
                  type="button"
                >
                  <TokenIcon symbol={token.icon} size={44} />
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">
                      {token.symbol}
                    </h4>
                    <p className="text-sm text-muted-foreground">{token.chain}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-foreground">
                      {token.balance.toLocaleString()}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      ${token.usdValue.toLocaleString()}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        );

      case "enter-details":
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            {/* Source Chain */}
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                From Chain
              </label>
              <button
                onClick={() => setShowChainSelector(true)}
                className="w-full flex items-center justify-between p-4 bg-card rounded-2xl border border-border"
                type="button"
              >
                <div className="flex items-center gap-3">
                  <TokenIcon symbol={selectedChain.icon} size={32} />
                  <span className="font-medium">{selectedChain.name}</span>
                </div>
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Selected Token */}
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                Token
              </label>
              <button
                onClick={() => setShowTokenSelector(true)}
                className="w-full flex items-center justify-between p-4 bg-card rounded-2xl border border-border"
                type="button"
              >
                <div className="flex items-center gap-3">
                  {selectedToken && (
                    <>
                      <TokenIcon symbol={selectedToken.icon} size={32} />
                      <span className="font-medium">{selectedToken.symbol}</span>
                    </>
                  )}
                </div>
                <span className="text-muted-foreground">
                  Balance: {selectedToken?.balance.toLocaleString()}
                </span>
              </button>
            </div>

            {/* Destination Chain */}
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                To Chain
              </label>
              <button
                onClick={() => setShowDestChainSelector(true)}
                className="w-full flex items-center justify-between p-4 bg-card rounded-2xl border border-border"
                type="button"
              >
                <div className="flex items-center gap-3">
                  <TokenIcon symbol={destinationChain.icon} size={32} />
                  <span className="font-medium">{destinationChain.name}</span>
                </div>
                <ChevronDown className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>

            {/* Amount */}
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                Amount
              </label>
              <div className="relative">
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="h-14 rounded-xl text-lg pr-20"
                />
                <button
                  onClick={() =>
                    setAmount(selectedToken?.balance.toString() || "")
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-primary text-sm font-semibold"
                  type="button"
                >
                  MAX
                </button>
              </div>
            </div>

            {/* Recipient Address */}
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">
                Recipient Address
              </label>
              <div className="relative">
                <Input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="0x... or scan QR"
                  className="h-14 rounded-xl pr-12"
                />
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  type="button"
                  aria-label="Scan QR"
                >
                  <QrCode className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Fee Info */}
            <div className="bg-muted rounded-xl p-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Network Fee</span>
                <span className="text-foreground">
                  {selectedChain.id === destinationChain.id ? "0.00" : "~$0.50"}
                </span>
              </div>
              {selectedChain.id !== destinationChain.id && (
                <p className="text-xs text-muted-foreground mt-2">
                  Cross-chain transfer via bridge
                </p>
              )}
            </div>

            <Button
              onClick={handleConfirm}
              disabled={!amount || !address}
              className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
            >
              Review Transaction
            </Button>
          </motion.div>
        );

      case "confirm":
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="text-center"
          >
            <div className="mb-6">
              <TokenIcon
                symbol={selectedToken?.icon || ""}
                size={64}
                className="mx-auto"
              />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">
              -{amount} {selectedToken?.symbol}
            </h2>
            <p className="text-muted-foreground mb-8">
              ~$
              {(
                Number.parseFloat(amount || "0") * (selectedToken?.price || 0)
              ).toFixed(2)}
            </p>

            <div className="bg-card rounded-2xl p-4 space-y-4 text-left mb-8">
              <div className="flex justify-between">
                <span className="text-muted-foreground">To</span>
                <span className="text-foreground font-mono text-sm">
                  {address.slice(0, 8)}...{address.slice(-6)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network</span>
                <span className="text-foreground">
                  {selectedChain.name}{" "}
                  {selectedChain.id !== destinationChain.id
                    ? `-> ${destinationChain.name}`
                    : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Fee</span>
                <span className="text-foreground">
                  {selectedChain.id === destinationChain.id
                    ? "0 (Gasless)"
                    : "~$0.50"}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                onClick={handleSend}
                className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
              >
                Confirm & Send
              </Button>
              <Button
                onClick={() => setStep("enter-details")}
                variant="outline"
                className="w-full h-14 rounded-xl"
              >
                Cancel
              </Button>
            </div>
          </motion.div>
        );

      case "success":
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-8"
          >
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Sent!</h2>
            <p className="text-muted-foreground mb-2">
              -{amount} {selectedToken?.symbol}
            </p>

            <div className="bg-card rounded-2xl p-4 space-y-3 text-left my-8 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sent to</span>
                <span className="text-foreground font-mono">
                  {address.slice(0, 8)}...{address.slice(-6)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="text-green-600">Succeeded</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network</span>
                <span className="text-foreground">
                  {selectedChain.name} -{">"} {destinationChain.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transaction Hash</span>
                <span className="text-primary underline cursor-pointer">
                  0xc57439ce...f6aec0e1e
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <Button className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button
                onClick={onBack}
                variant="outline"
                className="w-full h-14 rounded-xl bg-transparent"
              >
                Done
              </Button>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center gap-4 p-4 border-b border-border">
        <button
          onClick={step === "select-token" ? onBack : () => setStep("select-token")}
          className="p-2 rounded-full hover:bg-muted"
          type="button"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-semibold">Send</h1>
      </div>

      <div className="p-4">
        <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
      </div>

      {/* Chain Selector Modal */}
      {(showChainSelector || showDestChainSelector) && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="w-full bg-card rounded-t-3xl p-6"
          >
            <h3 className="text-xl font-bold mb-4">Select Chain</h3>
            <div className="space-y-2">
              {chains.map((chain) => (
                <button
                  key={chain.id}
                  onClick={() => {
                    if (showChainSelector) {
                      setSelectedChain(chain);
                      setShowChainSelector(false);
                    } else {
                      setDestinationChain(chain);
                      setShowDestChainSelector(false);
                    }
                  }}
                  className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-muted"
                  type="button"
                >
                  <TokenIcon symbol={chain.icon} size={40} />
                  <span className="font-medium">{chain.name}</span>
                </button>
              ))}
            </div>
            <Button
              onClick={() => {
                setShowChainSelector(false);
                setShowDestChainSelector(false);
              }}
              variant="outline"
              className="w-full mt-4 h-12 rounded-xl"
            >
              Cancel
            </Button>
          </motion.div>
        </div>
      )}

      {/* Token Selector Modal */}
      {showTokenSelector && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="w-full bg-card rounded-t-3xl p-6 max-h-[80vh] overflow-auto"
          >
            <h3 className="text-xl font-bold mb-4">Select Token</h3>
            <div className="space-y-2">
              {tokens.map((token) => (
                <button
                  key={token.id}
                  onClick={() => handleSelectToken(token)}
                  className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-muted"
                  type="button"
                >
                  <TokenIcon symbol={token.icon} size={40} />
                  <div className="flex-1 text-left">
                    <span className="font-medium">{token.symbol}</span>
                    <p className="text-sm text-muted-foreground">{token.chain}</p>
                  </div>
                  <span className="text-muted-foreground">
                    {token.balance.toLocaleString()}
                  </span>
                </button>
              ))}
            </div>
            <Button
              onClick={() => setShowTokenSelector(false)}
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
