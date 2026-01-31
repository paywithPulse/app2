"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CreditCard,
  ChevronRight,
  Eye,
  EyeOff,
  Copy,
  Check,
  Lock,
  Settings,
  ChevronLeft,
  Wifi,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useWallet } from "@/lib/wallet-context";
import Image from "next/image";

type Step = "overview" | "apply" | "details" | "customize" | "success";

const cardStyles = [
  { id: "dark", name: "Dark", bg: "bg-gray-900", text: "text-white" },
  {
    id: "gradient",
    name: "Gradient",
    bg: "bg-gradient-to-br from-[#4A90E2] to-[#00C9B7]",
    text: "text-white",
  },
  { id: "gold", name: "Gold", bg: "bg-amber-500", text: "text-black" },
  { id: "platinum", name: "Platinum", bg: "bg-slate-400", text: "text-black" },
];

export function CardScreen() {
  const { user } = useWallet();
  const [hasCard, setHasCard] = useState(false);
  const [step, setStep] = useState<Step>("overview");
  const [showCardDetails, setShowCardDetails] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState(cardStyles[0]);

  // Application form state
  const [formData, setFormData] = useState({
    fullName: user?.name || "",
    address: "",
    city: "",
    postalCode: "",
    country: "Nigeria",
    cardType: "virtual" as "virtual" | "physical",
  });

  const cardNumber = "4394 4544 9820 6584";
  const expiryDate = "10/30";
  const cvv = "123";

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleApply = () => {
    setStep("apply");
  };

  const handleSubmitApplication = () => {
    setStep("customize");
  };

  const handleCompleteApplication = () => {
    setHasCard(true);
    setStep("success");
  };

  const renderCard = (showDetails: boolean) => (
    <div
      className={`relative w-full max-w-sm aspect-[1.586/1] rounded-2xl p-6 ${selectedStyle.bg} ${selectedStyle.text} shadow-xl`}
    >
      {/* Card Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 400 250">
          <circle cx="350" cy="50" r="100" fill="currentColor" />
          <circle cx="380" cy="80" r="80" fill="currentColor" />
        </svg>
      </div>

      <div className="relative h-full flex flex-col justify-between">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/pulse-logo.png"
              alt="Pulse"
              width={24}
              height={24}
              className="brightness-0 invert"
            />
            <span className="font-bold text-sm">PULSE</span>
          </div>
          <span className="text-xs opacity-80">DEBIT</span>
        </div>

        {/* Chip & Contactless */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-9 rounded-md bg-amber-400/90 grid grid-cols-4 grid-rows-3 gap-0.5 p-1">
            {[...Array(12)].map((_, i) => (
              <div
                key={`chip-${i}`}
                className="bg-amber-600/50 rounded-[1px]"
              />
            ))}
          </div>
          <Wifi className="w-6 h-6 rotate-90 opacity-80" />
        </div>

        {/* Card Number */}
        <div>
          <p className="text-lg font-mono tracking-wider">
            {showDetails ? cardNumber : "**** **** **** 6584"}
          </p>
        </div>

        {/* Bottom Row */}
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] opacity-60 mb-0.5">Expires</p>
            <p className="text-sm font-mono">
              {showDetails ? expiryDate : "**/**"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">{user?.name || "Card Holder"}</p>
          </div>
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-red-500 opacity-80" />
            <div className="w-8 h-8 rounded-full bg-amber-500 opacity-80 -ml-3" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderOverview = () => (
    <div className="p-4">
      {hasCard ? (
        <>
          {/* Card Display */}
          <div className="flex justify-center mb-6">
            {renderCard(showCardDetails)}
          </div>

          {/* Toggle Details */}
          <div className="flex justify-center mb-6">
            <button
              onClick={() => setShowCardDetails(!showCardDetails)}
              className="flex items-center gap-2 text-sm text-muted-foreground"
              type="button"
            >
              {showCardDetails ? (
                <>
                  <EyeOff className="w-4 h-4" />
                  Hide Details
                </>
              ) : (
                <>
                  <Eye className="w-4 h-4" />
                  Show Details
                </>
              )}
            </button>
          </div>

          {/* Card Details */}
          <div className="bg-card rounded-2xl p-4 border border-border space-y-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Card Number</span>
              <div className="flex items-center gap-2">
                <span className="font-mono">
                  {showCardDetails ? cardNumber : "**** **** **** 6584"}
                </span>
                <button
                  onClick={() => handleCopy(cardNumber.replace(/\s/g, ""), "number")}
                  type="button"
                  aria-label="Copy card number"
                >
                  {copiedField === "number" ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Expiry Date</span>
              <span className="font-mono">
                {showCardDetails ? expiryDate : "**/**"}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">CVV</span>
              <div className="flex items-center gap-2">
                <span className="font-mono">
                  {showCardDetails ? cvv : "***"}
                </span>
                <button
                  onClick={() => handleCopy(cvv, "cvv")}
                  type="button"
                  aria-label="Copy CVV"
                >
                  {copiedField === "cvv" ? (
                    <Check className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-muted-foreground" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border"
              type="button"
            >
              <Lock className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Freeze Card</span>
            </button>
            <button
              className="flex items-center gap-3 p-4 bg-card rounded-xl border border-border"
              type="button"
            >
              <Settings className="w-5 h-5 text-muted-foreground" />
              <span className="font-medium">Settings</span>
            </button>
          </div>
        </>
      ) : (
        /* No Card State */
        <div className="text-center py-12">
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
            <CreditCard className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Get Your Pulse Card
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xs mx-auto">
            Spend your crypto anywhere with a virtual or physical Pulse debit
            card
          </p>

          <div className="space-y-3">
            <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold">Virtual Card</h3>
                <p className="text-sm text-muted-foreground">
                  Instant access for online purchases
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </div>

            <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4 opacity-60">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="flex-1 text-left">
                <h3 className="font-semibold">Physical Card</h3>
                <p className="text-sm text-muted-foreground">Coming soon</p>
              </div>
              <span className="text-xs text-muted-foreground px-2 py-1 rounded-full border border-border">
                Soon
              </span>
            </div>
          </div>

          <Button
            onClick={handleApply}
            className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold mt-8"
          >
            Apply for Card
          </Button>
        </div>
      )}
    </div>
  );

  const renderApply = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4"
    >
      <button
        onClick={() => setStep("overview")}
        className="flex items-center text-muted-foreground mb-6"
        type="button"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back
      </button>

      <h2 className="text-2xl font-bold text-foreground mb-2">
        Apply for Card
      </h2>
      <p className="text-muted-foreground mb-6">
        Fill in your details to get your Pulse card
      </p>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="fullName"
            className="text-sm text-muted-foreground mb-1 block"
          >
            Full Name (as it appears on ID)
          </label>
          <Input
            id="fullName"
            value={formData.fullName}
            onChange={(e) =>
              setFormData({ ...formData, fullName: e.target.value })
            }
            placeholder="John Doe"
            className="h-14 rounded-xl"
          />
        </div>

        <div>
          <label
            htmlFor="address"
            className="text-sm text-muted-foreground mb-1 block"
          >
            Street Address
          </label>
          <Input
            id="address"
            value={formData.address}
            onChange={(e) =>
              setFormData({ ...formData, address: e.target.value })
            }
            placeholder="123 Main Street"
            className="h-14 rounded-xl"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="city"
              className="text-sm text-muted-foreground mb-1 block"
            >
              City
            </label>
            <Input
              id="city"
              value={formData.city}
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
              placeholder="Lagos"
              className="h-14 rounded-xl"
            />
          </div>
          <div>
            <label
              htmlFor="postalCode"
              className="text-sm text-muted-foreground mb-1 block"
            >
              Postal Code
            </label>
            <Input
              id="postalCode"
              value={formData.postalCode}
              onChange={(e) =>
                setFormData({ ...formData, postalCode: e.target.value })
              }
              placeholder="100001"
              className="h-14 rounded-xl"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="country"
            className="text-sm text-muted-foreground mb-1 block"
          >
            Country
          </label>
          <Input
            id="country"
            value={formData.country}
            onChange={(e) =>
              setFormData({ ...formData, country: e.target.value })
            }
            placeholder="Nigeria"
            className="h-14 rounded-xl"
          />
        </div>

        <div>
          <label className="text-sm text-muted-foreground mb-2 block">
            Card Type
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setFormData({ ...formData, cardType: "virtual" })}
              className={`p-4 rounded-xl border-2 transition-colors ${
                formData.cardType === "virtual"
                  ? "border-primary bg-primary/5"
                  : "border-border"
              }`}
              type="button"
            >
              <CreditCard className="w-6 h-6 mx-auto mb-2" />
              <p className="font-medium">Virtual</p>
              <p className="text-xs text-muted-foreground">Instant</p>
            </button>
            <button
              disabled
              className="p-4 rounded-xl border-2 border-border opacity-50"
              type="button"
            >
              <CreditCard className="w-6 h-6 mx-auto mb-2" />
              <p className="font-medium">Physical</p>
              <p className="text-xs text-muted-foreground">Coming soon</p>
            </button>
          </div>
        </div>
      </div>

      <Button
        onClick={handleSubmitApplication}
        disabled={!formData.fullName || !formData.address}
        className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold mt-8"
      >
        Continue
      </Button>
    </motion.div>
  );

  const renderCustomize = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4"
    >
      <button
        onClick={() => setStep("apply")}
        className="flex items-center text-muted-foreground mb-6"
        type="button"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back
      </button>

      <h2 className="text-2xl font-bold text-foreground mb-2">
        Customize Your Card
      </h2>
      <p className="text-muted-foreground mb-6">Choose your card style</p>

      {/* Card Preview */}
      <div className="flex justify-center mb-8">{renderCard(false)}</div>

      {/* Style Options */}
      <div className="grid grid-cols-4 gap-3 mb-8">
        {cardStyles.map((style) => (
          <button
            key={style.id}
            onClick={() => setSelectedStyle(style)}
            className={`aspect-square rounded-xl ${style.bg} border-2 transition-all ${
              selectedStyle.id === style.id
                ? "border-primary scale-105"
                : "border-transparent"
            }`}
            type="button"
            aria-label={`Select ${style.name} style`}
          />
        ))}
      </div>

      <Button
        onClick={handleCompleteApplication}
        className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
      >
        Complete Application
      </Button>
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
      <h2 className="text-2xl font-bold text-foreground mb-2">
        Card Created!
      </h2>
      <p className="text-muted-foreground mb-8">
        Your virtual Pulse card is ready to use
      </p>

      {/* Card Preview */}
      <div className="flex justify-center mb-8">{renderCard(false)}</div>

      <Button
        onClick={() => setStep("overview")}
        className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold"
      >
        View My Card
      </Button>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center justify-center p-4 border-b border-border">
        <h1 className="text-xl font-semibold">Card</h1>
      </div>

      <AnimatePresence mode="wait">
        {step === "overview" && renderOverview()}
        {step === "apply" && renderApply()}
        {step === "customize" && renderCustomize()}
        {step === "success" && renderSuccess()}
      </AnimatePresence>
    </div>
  );
}
