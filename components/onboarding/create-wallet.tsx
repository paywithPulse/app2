"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronLeft,
  Copy,
  Check,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { useWallet } from "@/lib/wallet-context";

interface CreateWalletProps {
  onComplete: () => void;
}

type Step =
  | "choose"
  | "create-name"
  | "seed-phrase"
  | "verify-seed"
  | "import"
  | "set-pin";

const generateSeedPhrase = () => {
  const words = [
    "abandon",
    "ability",
    "able",
    "about",
    "above",
    "absent",
    "absorb",
    "abstract",
    "absurd",
    "abuse",
    "access",
    "accident",
    "account",
    "accuse",
    "achieve",
    "acid",
    "acoustic",
    "acquire",
    "across",
    "act",
    "action",
    "actor",
    "actress",
    "actual",
  ];
  const phrase: string[] = [];
  for (let i = 0; i < 12; i++) {
    phrase.push(words[Math.floor(Math.random() * words.length)]);
  }
  return phrase;
};

export function CreateWallet({ onComplete }: CreateWalletProps) {
  const { setHasWallet, setUser } = useWallet();
  const [step, setStep] = useState<Step>("choose");
  const [walletName, setWalletName] = useState("");
  const [seedPhrase] = useState<string[]>(generateSeedPhrase);
  const [copiedSeed, setCopiedSeed] = useState(false);
  const [showSeed, setShowSeed] = useState(false);
  const [verifyWords, setVerifyWords] = useState<Record<number, string>>({});
  const [importPhrase, setImportPhrase] = useState("");
  const [pin, setPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [pinStep, setPinStep] = useState<"create" | "confirm">("create");

  const handleCopySeed = () => {
    navigator.clipboard.writeText(seedPhrase.join(" "));
    setCopiedSeed(true);
    setTimeout(() => setCopiedSeed(false), 2000);
  };

  const handleVerifySeed = () => {
    const word3 = seedPhrase[2];
    const word7 = seedPhrase[6];
    const word11 = seedPhrase[10];

    if (
      verifyWords[3] === word3 &&
      verifyWords[7] === word7 &&
      verifyWords[11] === word11
    ) {
      setStep("set-pin");
    } else {
      alert("Incorrect words. Please try again.");
    }
  };

  const handleSetPin = () => {
    if (pinStep === "create") {
      if (pin.length === 6) {
        setPinStep("confirm");
      }
    } else {
      if (pin === confirmPin) {
        setUser({
          id: "1",
          name: walletName || "Emmy Cryptt",
          avatar: "/avatars/pixel-avatar.png",
          address: "0xF18D...4746",
          pin,
        });
        setHasWallet(true);
        onComplete();
      } else {
        alert("PINs do not match. Please try again.");
        setConfirmPin("");
      }
    }
  };

  const handleImportWallet = () => {
    const words = importPhrase.trim().split(/\s+/);
    if (words.length === 12 || words.length === 24) {
      setStep("set-pin");
    } else {
      alert("Please enter a valid 12 or 24 word seed phrase.");
    }
  };

  const renderStep = () => {
    switch (step) {
      case "choose":
        return (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col h-full"
          >
            <div className="flex-1 flex flex-col items-center justify-center px-6">
              <Image
                src="/pulse-logo.png"
                alt="Pulse"
                width={80}
                height={80}
                className="mb-6"
              />
              <h1 className="text-2xl font-bold text-foreground mb-2">
                Welcome to Pulse
              </h1>
              <p className="text-muted-foreground text-center mb-8">
                Create a new wallet or import an existing one
              </p>

              <div className="w-full space-y-4">
                <Button
                  onClick={() => setStep("create-name")}
                  className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
                >
                  Create New Wallet
                </Button>
                <Button
                  onClick={() => setStep("import")}
                  variant="outline"
                  className="w-full h-14 rounded-xl font-semibold"
                >
                  Import Existing Wallet
                </Button>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-background text-muted-foreground">
                      Or continue with
                    </span>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1 h-12 rounded-xl bg-transparent"
                    onClick={() => setStep("create-name")}
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 h-12 rounded-xl bg-transparent"
                    onClick={() => setStep("create-name")}
                  >
                    <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                      <path
                        fill="currentColor"
                        d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
                      />
                    </svg>
                    Apple
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case "create-name":
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full p-6"
          >
            <button
              onClick={() => setStep("choose")}
              className="flex items-center text-muted-foreground mb-8"
              type="button"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </button>

            <h1 className="text-2xl font-bold text-foreground mb-2">
              Name Your Wallet
            </h1>
            <p className="text-muted-foreground mb-8">
              Give your wallet a name to help you identify it
            </p>

            <Input
              value={walletName}
              onChange={(e) => setWalletName(e.target.value)}
              placeholder="e.g., My Main Wallet"
              className="h-14 rounded-xl text-lg"
            />

            <div className="mt-auto">
              <Button
                onClick={() => setStep("seed-phrase")}
                disabled={!walletName.trim()}
                className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
              >
                Continue
              </Button>
            </div>
          </motion.div>
        );

      case "seed-phrase":
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full p-6"
          >
            <button
              onClick={() => setStep("create-name")}
              className="flex items-center text-muted-foreground mb-8"
              type="button"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-full bg-primary/10">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-2xl font-bold text-foreground">
                Your Seed Phrase
              </h1>
            </div>
            <p className="text-muted-foreground mb-6">
              Write down these 12 words in order. Never share them with anyone.
            </p>

            <div className="relative bg-card rounded-2xl p-4 border border-border mb-4">
              <button
                onClick={() => setShowSeed(!showSeed)}
                className="absolute top-3 right-3 p-2"
                type="button"
              >
                {showSeed ? (
                  <EyeOff className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Eye className="w-5 h-5 text-muted-foreground" />
                )}
              </button>

              <div className="grid grid-cols-3 gap-2">
                {seedPhrase.map((word, index) => (
                  <div
                    key={`seed-${index}-${word}`}
                    className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2"
                  >
                    <span className="text-xs text-muted-foreground w-4">
                      {index + 1}
                    </span>
                    <span
                      className={`text-sm font-medium ${showSeed ? "" : "blur-sm"}`}
                    >
                      {word}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              onClick={handleCopySeed}
              className="mb-4 h-12 rounded-xl bg-transparent"
            >
              {copiedSeed ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Seed Phrase
                </>
              )}
            </Button>

            <div className="mt-auto">
              <Button
                onClick={() => setStep("verify-seed")}
                className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
              >
                {"I've Saved My Seed Phrase"}
              </Button>
            </div>
          </motion.div>
        );

      case "verify-seed":
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full p-6"
          >
            <button
              onClick={() => setStep("seed-phrase")}
              className="flex items-center text-muted-foreground mb-8"
              type="button"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </button>

            <h1 className="text-2xl font-bold text-foreground mb-2">
              Verify Seed Phrase
            </h1>
            <p className="text-muted-foreground mb-8">
              Enter the words at positions 3, 7, and 11 to verify
            </p>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="word3"
                  className="text-sm text-muted-foreground mb-1 block"
                >
                  Word #3
                </label>
                <Input
                  id="word3"
                  value={verifyWords[3] || ""}
                  onChange={(e) =>
                    setVerifyWords((prev) => ({ ...prev, 3: e.target.value }))
                  }
                  placeholder="Enter word #3"
                  className="h-14 rounded-xl"
                />
              </div>
              <div>
                <label
                  htmlFor="word7"
                  className="text-sm text-muted-foreground mb-1 block"
                >
                  Word #7
                </label>
                <Input
                  id="word7"
                  value={verifyWords[7] || ""}
                  onChange={(e) =>
                    setVerifyWords((prev) => ({ ...prev, 7: e.target.value }))
                  }
                  placeholder="Enter word #7"
                  className="h-14 rounded-xl"
                />
              </div>
              <div>
                <label
                  htmlFor="word11"
                  className="text-sm text-muted-foreground mb-1 block"
                >
                  Word #11
                </label>
                <Input
                  id="word11"
                  value={verifyWords[11] || ""}
                  onChange={(e) =>
                    setVerifyWords((prev) => ({ ...prev, 11: e.target.value }))
                  }
                  placeholder="Enter word #11"
                  className="h-14 rounded-xl"
                />
              </div>
            </div>

            <div className="mt-auto">
              <Button
                onClick={handleVerifySeed}
                disabled={!verifyWords[3] || !verifyWords[7] || !verifyWords[11]}
                className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
              >
                Verify & Continue
              </Button>
            </div>
          </motion.div>
        );

      case "import":
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full p-6"
          >
            <button
              onClick={() => setStep("choose")}
              className="flex items-center text-muted-foreground mb-8"
              type="button"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </button>

            <h1 className="text-2xl font-bold text-foreground mb-2">
              Import Wallet
            </h1>
            <p className="text-muted-foreground mb-8">
              Enter your 12 or 24 word seed phrase
            </p>

            <textarea
              value={importPhrase}
              onChange={(e) => setImportPhrase(e.target.value)}
              placeholder="Enter your seed phrase, separated by spaces..."
              className="w-full h-40 p-4 rounded-xl border border-border bg-card text-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <div className="mt-auto">
              <Button
                onClick={handleImportWallet}
                disabled={!importPhrase.trim()}
                className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
              >
                Import Wallet
              </Button>
            </div>
          </motion.div>
        );

      case "set-pin":
        return (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="flex flex-col h-full p-6"
          >
            <button
              onClick={() => setStep("verify-seed")}
              className="flex items-center text-muted-foreground mb-8"
              type="button"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back
            </button>

            <h1 className="text-2xl font-bold text-foreground mb-2">
              {pinStep === "create" ? "Set Transaction PIN" : "Confirm PIN"}
            </h1>
            <p className="text-muted-foreground mb-8">
              {pinStep === "create"
                ? "Create a 6-digit PIN for transactions"
                : "Re-enter your PIN to confirm"}
            </p>

            <div className="flex justify-center gap-3 mb-8">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={`pin-dot-${i}`}
                  className={`w-4 h-4 rounded-full ${
                    (pinStep === "create" ? pin : confirmPin).length > i
                      ? "bg-primary"
                      : "bg-muted"
                  }`}
                />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 max-w-xs mx-auto">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "del"].map((num) => (
                <button
                  key={`numpad-${num}`}
                  onClick={() => {
                    if (num === "del") {
                      if (pinStep === "create") {
                        setPin((prev) => prev.slice(0, -1));
                      } else {
                        setConfirmPin((prev) => prev.slice(0, -1));
                      }
                    } else if (num !== "") {
                      if (pinStep === "create" && pin.length < 6) {
                        setPin((prev) => prev + num);
                      } else if (pinStep === "confirm" && confirmPin.length < 6) {
                        setConfirmPin((prev) => prev + num);
                      }
                    }
                  }}
                  className={`h-16 rounded-xl text-xl font-semibold ${
                    num === ""
                      ? ""
                      : "bg-card border border-border hover:bg-muted active:bg-muted/80"
                  }`}
                  disabled={num === ""}
                  type="button"
                >
                  {num === "del" ? (
                    <ChevronLeft className="w-6 h-6 mx-auto" />
                  ) : (
                    num
                  )}
                </button>
              ))}
            </div>

            <div className="mt-auto">
              <Button
                onClick={handleSetPin}
                disabled={
                  pinStep === "create" ? pin.length !== 6 : confirmPin.length !== 6
                }
                className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
              >
                {pinStep === "create" ? "Continue" : "Create Wallet"}
              </Button>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
    </div>
  );
}
