"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ArrowUpDown,
  Search,
  X,
  Check,
  ChevronLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useWallet, type Token } from "@/lib/wallet-context";
import { TokenIcon } from "@/components/wallet/token-icon";

type Mode = "offramp" | "onramp" | "swap";

const banks = [
  { id: "access", name: "Access Bank" },
  { id: "gtbank", name: "GTBank" },
  { id: "firstbank", name: "First Bank Of Nigeria" },
  { id: "fidelity", name: "Fidelity Bank" },
  { id: "opay", name: "Opay" },
  { id: "wema", name: "Wema Bank" },
];

const fiatCurrencies = [
  { code: "NGN", name: "Nigerian Naira", flag: "NG", rate: 1470.51 },
  { code: "USD", name: "US Dollar", flag: "US", rate: 1 },
  { code: "EUR", name: "Euro", flag: "EU", rate: 0.92 },
  { code: "GBP", name: "British Pound", flag: "GB", rate: 0.79 },
];

export function ConvertScreen() {
  const { tokens } = useWallet();
  const [mode, setMode] = useState<Mode>("offramp");
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [selectedFiat, setSelectedFiat] = useState(fiatCurrencies[0]);
  const [amount, setAmount] = useState("");
  const [showTokenSelector, setShowTokenSelector] = useState(false);
  const [showBankSelector, setShowBankSelector] = useState(false);
  const [showFiatSelector, setShowFiatSelector] = useState(false);
  const [unifiedBalance, setUnifiedBalance] = useState(true);
  const [selectedBank, setSelectedBank] = useState<(typeof banks)[0] | null>(
    null
  );
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [step, setStep] = useState<"form" | "confirm" | "success">("form");

  // Calculate unified balances by token symbol
  const unifiedTokens = tokens.reduce(
    (acc, token) => {
      const existing = acc.find((t) => t.symbol === token.symbol);
      if (existing) {
        existing.balance += token.balance;
        existing.usdValue += token.usdValue;
        existing.chains.push(token.chain);
      } else {
        acc.push({
          ...token,
          chains: [token.chain],
        });
      }
      return acc;
    },
    [] as (Token & { chains: string[] })[]
  );

  const displayTokens = unifiedBalance ? unifiedTokens : tokens;
  const filteredTokens = displayTokens.filter(
    (token) =>
      token.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      token.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const fiatAmount = selectedToken
    ? Number.parseFloat(amount || "0") * selectedToken.price * selectedFiat.rate
    : 0;

  const handleProceed = () => {
    if (mode === "offramp") {
      if (selectedToken && amount && selectedBank && accountNumber) {
        setStep("confirm");
      }
    }
  };

  const handleConfirm = () => {
    setStep("success");
  };

  const renderForm = () => (
    <div className="p-4 space-y-6">
      {/* Mode Tabs */}
      <div className="flex bg-muted rounded-xl p-1">
        {[
          { id: "offramp" as Mode, label: "Off-Ramp" },
          { id: "onramp" as Mode, label: "On-Ramp" },
          { id: "swap" as Mode, label: "Swap" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setMode(tab.id)}
            className={`flex-1 py-3 rounded-lg text-sm font-medium transition-colors ${
              mode === tab.id
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground"
            }`}
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Send Section */}
      <div className="bg-card rounded-2xl p-4 border border-border">
        <div className="flex justify-between items-center mb-3">
          <span className="text-muted-foreground">Send</span>
          <span className="text-sm text-muted-foreground">
            Total {selectedToken?.symbol || ""}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowTokenSelector(true)}
            className="flex items-center gap-2"
            type="button"
          >
            {selectedToken ? (
              <>
                <TokenIcon symbol={selectedToken.icon} size={40} />
                <span className="font-semibold text-lg">
                  {selectedToken.symbol}
                </span>
              </>
            ) : (
              <span className="text-muted-foreground">Select token</span>
            )}
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </button>
          <div className="text-right">
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="text-right text-2xl font-bold border-none bg-transparent p-0 h-auto w-32"
            />
          </div>
        </div>
      </div>

      {/* Swap Icon */}
      <div className="flex justify-center -my-2">
        <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center">
          <ArrowUpDown className="w-5 h-5 text-primary" />
        </div>
      </div>

      {/* Receive Section */}
      <div className="bg-card rounded-2xl p-4 border border-border">
        <div className="flex justify-between items-center mb-3">
          <span className="text-muted-foreground">Receive</span>
          <span className="text-sm text-muted-foreground">
            Total {selectedFiat.code}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowFiatSelector(true)}
            className="flex items-center gap-2"
            type="button"
          >
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
              {selectedFiat.code === "NGN" ? (
                <svg viewBox="0 0 40 40" className="w-full h-full">
                  <rect width="40" height="40" fill="#008751" />
                  <rect x="13" y="0" width="14" height="40" fill="white" />
                </svg>
              ) : (
                <span className="text-lg">{selectedFiat.flag}</span>
              )}
            </div>
            <span className="font-semibold text-lg">{selectedFiat.code}</span>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </button>
          <span className="text-2xl font-bold">
            {fiatAmount.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      </div>

      {/* Exchange Rate */}
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Rate</span>
        <span className="text-foreground">
          $1 ~ {selectedFiat.code === "NGN" ? "N" : ""}
          {selectedFiat.rate.toLocaleString()}
        </span>
      </div>

      {/* Bank Selection (for off-ramp) */}
      {mode === "offramp" && (
        <div className="space-y-4">
          <div className="flex items-center gap-4 bg-card rounded-xl p-4 border border-border">
            <button
              onClick={() => setShowBankSelector(true)}
              className="flex-1 flex items-center justify-between"
              type="button"
            >
              <span
                className={
                  selectedBank ? "font-medium" : "text-muted-foreground"
                }
              >
                {selectedBank?.name || "Select Bank"}
              </span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </button>
            <div className="w-px h-8 bg-border" />
            <Input
              value={accountNumber}
              onChange={(e) => {
                setAccountNumber(e.target.value);
                // Simulate account lookup
                if (e.target.value.length === 10) {
                  setAccountName("Omekwu Geraldine Ifeoma");
                } else {
                  setAccountName("");
                }
              }}
              placeholder="Account Number"
              className="flex-1 border-none bg-transparent p-0 h-auto"
              maxLength={10}
            />
          </div>
          {accountName && (
            <p className="text-right text-sm text-foreground">{accountName}</p>
          )}
        </div>
      )}

      {/* Proceed Button */}
      <Button
        onClick={handleProceed}
        disabled={
          !selectedToken ||
          !amount ||
          (mode === "offramp" && (!selectedBank || !accountNumber))
        }
        className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
      >
        Proceed
      </Button>
    </div>
  );

  const renderConfirm = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4"
    >
      <button
        onClick={() => setStep("form")}
        className="flex items-center text-muted-foreground mb-6"
        type="button"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back
      </button>

      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          {selectedFiat.code === "NGN" ? (
            <svg viewBox="0 0 40 40" className="w-10 h-10">
              <rect width="40" height="40" fill="#008751" />
              <rect x="13" y="0" width="14" height="40" fill="white" />
            </svg>
          ) : (
            <span className="text-2xl">{selectedFiat.flag}</span>
          )}
        </div>
        <h2 className="text-3xl font-bold text-foreground">
          {selectedFiat.code === "NGN" ? "N" : selectedFiat.code}
          {fiatAmount.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </h2>
        <p className="text-muted-foreground">
          ~ {amount} {selectedToken?.symbol}
        </p>
      </div>

      <div className="bg-card rounded-2xl p-4 space-y-4 border border-border mb-8">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Account Name</span>
          <span className="text-foreground">{accountName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Bank Name</span>
          <span className="text-foreground">{selectedBank?.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Account number</span>
          <span className="text-foreground">{accountNumber}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Status</span>
          <span className="text-yellow-600">Pending</span>
        </div>
      </div>

      <div className="space-y-3">
        <Button
          onClick={handleConfirm}
          className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
        >
          Confirm Transaction
        </Button>
        <Button
          onClick={() => setStep("form")}
          variant="outline"
          className="w-full h-14 rounded-xl"
        >
          Cancel
        </Button>
      </div>
    </motion.div>
  );

  const renderSuccess = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-4 text-center"
    >
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6 mt-8">
        <Check className="w-10 h-10 text-green-600" />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2">Success!</h2>
      <p className="text-muted-foreground mb-8">
        Your off-ramp transaction has been processed
      </p>

      <div className="bg-card rounded-2xl p-4 space-y-3 border border-border mb-8 text-left text-sm">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Amount Sent</span>
          <span className="text-foreground">
            {amount} {selectedToken?.symbol}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Amount Received</span>
          <span className="text-foreground">
            {selectedFiat.code === "NGN" ? "N" : selectedFiat.code}
            {fiatAmount.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">To Account</span>
          <span className="text-foreground">{accountNumber}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Status</span>
          <span className="text-green-600">Completed</span>
        </div>
      </div>

      <Button
        onClick={() => {
          setStep("form");
          setAmount("");
          setAccountNumber("");
          setAccountName("");
          setSelectedBank(null);
          setSelectedToken(null);
        }}
        className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
      >
        Done
      </Button>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h1 className="text-xl font-semibold">
          {mode === "offramp"
            ? "Off-Ramp"
            : mode === "onramp"
              ? "On-Ramp"
              : "Swap"}
        </h1>
        <Search className="w-5 h-5 text-muted-foreground" />
      </div>

      <AnimatePresence mode="wait">
        {step === "form" && renderForm()}
        {step === "confirm" && renderConfirm()}
        {step === "success" && renderSuccess()}
      </AnimatePresence>

      {/* Token Selector Modal */}
      {showTokenSelector && (
        <div className="fixed inset-0 bg-background z-50">
          <div className="flex items-center gap-4 p-4 border-b border-border">
            <button
              onClick={() => setShowTokenSelector(false)}
              type="button"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-semibold">Choose Asset</h2>
          </div>

          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="pl-10 h-12 rounded-xl"
              />
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-medium">Unified Balance Mode</p>
                <p className="text-sm text-muted-foreground">
                  {unifiedBalance
                    ? "Merge your balances for a single seamless off-ramp."
                    : "Choose a balance to off-ramp from."}
                </p>
              </div>
              <Switch
                checked={unifiedBalance}
                onCheckedChange={setUnifiedBalance}
              />
            </div>

            <div className="space-y-2">
              {filteredTokens.map((token) => (
                <button
                  key={token.id}
                  onClick={() => {
                    setSelectedToken(token);
                    setShowTokenSelector(false);
                  }}
                  className="w-full flex items-center gap-3 p-4 bg-card rounded-xl hover:bg-muted"
                  type="button"
                >
                  <TokenIcon symbol={token.icon} size={44} />
                  <div className="flex-1 text-left">
                    <p className="font-semibold">{token.symbol}</p>
                    <p className="text-sm text-muted-foreground">
                      {"chains" in token
                        ? (token as Token & { chains: string[] }).chains.join(
                            ", "
                          )
                        : token.chain}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{token.balance.toFixed(2)}</p>
                    <p className="text-sm text-muted-foreground">
                      ${token.usdValue.toFixed(2)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bank Selector Modal */}
      {showBankSelector && (
        <div className="fixed inset-0 bg-background z-50">
          <div className="flex items-center gap-4 p-4 border-b border-border">
            <button
              onClick={() => setShowBankSelector(false)}
              type="button"
              aria-label="Close"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-semibold">Choose Bank</h2>
          </div>

          <div className="p-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input placeholder="Search" className="pl-10 h-12 rounded-xl" />
            </div>

            <p className="text-sm text-muted-foreground mb-4">
              Select your bank from the list below
            </p>

            <div className="space-y-2">
              {banks.map((bank) => (
                <button
                  key={bank.id}
                  onClick={() => {
                    setSelectedBank(bank);
                    setShowBankSelector(false);
                  }}
                  className="w-full p-4 bg-card rounded-xl text-left hover:bg-muted"
                  type="button"
                >
                  {bank.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Fiat Selector Modal */}
      {showFiatSelector && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            className="w-full bg-card rounded-t-3xl p-6"
          >
            <h3 className="text-xl font-bold mb-4">Select Currency</h3>
            <div className="space-y-2">
              {fiatCurrencies.map((fiat) => (
                <button
                  key={fiat.code}
                  onClick={() => {
                    setSelectedFiat(fiat);
                    setShowFiatSelector(false);
                  }}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl hover:bg-muted ${
                    selectedFiat.code === fiat.code ? "bg-muted" : ""
                  }`}
                  type="button"
                >
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    {fiat.code === "NGN" ? (
                      <svg viewBox="0 0 40 40" className="w-full h-full">
                        <rect width="40" height="40" fill="#008751" />
                        <rect x="13" y="0" width="14" height="40" fill="white" />
                      </svg>
                    ) : (
                      <span>{fiat.flag}</span>
                    )}
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium">{fiat.code}</p>
                    <p className="text-sm text-muted-foreground">{fiat.name}</p>
                  </div>
                  {selectedFiat.code === fiat.code && (
                    <Check className="w-5 h-5 text-primary" />
                  )}
                </button>
              ))}
            </div>
            <Button
              onClick={() => setShowFiatSelector(false)}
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
