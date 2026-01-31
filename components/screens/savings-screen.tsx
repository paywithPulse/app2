"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Target,
  Lock,
  Unlock,
  ChevronLeft,
  ChevronDown,
  Check,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { useWallet, type SavingsGoal, type Token } from "@/lib/wallet-context";
import { TokenIcon } from "@/components/wallet/token-icon";

type Step = "list" | "create" | "details" | "success";

export function SavingsScreen() {
  const { tokens, savingsGoals, addSavingsGoal, updateSavingsGoal } =
    useWallet();
  const [step, setStep] = useState<Step>("list");
  const [selectedGoal, setSelectedGoal] = useState<SavingsGoal | null>(null);
  const [showTokenSelector, setShowTokenSelector] = useState(false);

  // Form state
  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [selectedToken, setSelectedToken] = useState<Token | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [lockDuration, setLockDuration] = useState<number>(30); // days

  const handleCreateGoal = () => {
    if (goalName && targetAmount && selectedToken) {
      const newGoal: SavingsGoal = {
        id: Date.now().toString(),
        name: goalName,
        targetAmount: Number.parseFloat(targetAmount),
        currentAmount: 0,
        token: selectedToken.symbol,
        isLocked,
        unlockDate: isLocked
          ? new Date(Date.now() + lockDuration * 24 * 60 * 60 * 1000)
          : undefined,
        createdAt: new Date(),
      };
      addSavingsGoal(newGoal);
      setStep("success");
    }
  };

  const handleViewGoal = (goal: SavingsGoal) => {
    setSelectedGoal(goal);
    setStep("details");
  };

  const handleUnlock = () => {
    if (selectedGoal) {
      updateSavingsGoal(selectedGoal.id, { isLocked: false });
      setSelectedGoal({ ...selectedGoal, isLocked: false });
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  // Sample goals for demo
  const displayGoals: SavingsGoal[] =
    savingsGoals.length > 0
      ? savingsGoals
      : [
          {
            id: "1",
            name: "Emergency Fund",
            targetAmount: 1000,
            currentAmount: 450,
            token: "USDC",
            isLocked: true,
            unlockDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
          },
          {
            id: "2",
            name: "New Laptop",
            targetAmount: 2000,
            currentAmount: 800,
            token: "USDT",
            isLocked: false,
            createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
          },
          {
            id: "3",
            name: "Vacation",
            targetAmount: 5000,
            currentAmount: 1250,
            token: "DOT",
            isLocked: true,
            unlockDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
            createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000),
          },
        ];

  const renderList = () => (
    <div className="p-4">
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-card rounded-2xl p-4 border border-border">
          <p className="text-sm text-muted-foreground mb-1">Total Saved</p>
          <p className="text-2xl font-bold text-foreground">
            $
            {displayGoals
              .reduce((sum, g) => sum + g.currentAmount, 0)
              .toLocaleString()}
          </p>
        </div>
        <div className="bg-card rounded-2xl p-4 border border-border">
          <p className="text-sm text-muted-foreground mb-1">Goals</p>
          <p className="text-2xl font-bold text-foreground">
            {displayGoals.length}
          </p>
        </div>
      </div>

      {/* Goals List */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Savings Goals</h3>
        <Button
          onClick={() => setStep("create")}
          size="sm"
          className="rounded-full"
        >
          <Plus className="w-4 h-4 mr-1" />
          New Goal
        </Button>
      </div>

      {displayGoals.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Target className="w-10 h-10 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">
            No savings goals yet
          </h3>
          <p className="text-muted-foreground mb-6">
            Create your first savings goal to start saving
          </p>
          <Button onClick={() => setStep("create")} className="rounded-xl">
            <Plus className="w-4 h-4 mr-2" />
            Create Goal
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {displayGoals.map((goal) => {
            const progress = (goal.currentAmount / goal.targetAmount) * 100;
            return (
              <button
                key={goal.id}
                onClick={() => handleViewGoal(goal)}
                className="w-full bg-card rounded-2xl p-4 border border-border text-left"
                type="button"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <TokenIcon symbol={goal.token.toLowerCase()} size={40} />
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {goal.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {goal.token}
                      </p>
                    </div>
                  </div>
                  {goal.isLocked && (
                    <div className="flex items-center gap-1 text-amber-600 text-sm">
                      <Lock className="w-4 h-4" />
                      <span>Locked</span>
                    </div>
                  )}
                </div>
                <Progress value={progress} className="h-2 mb-2" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    ${goal.currentAmount.toLocaleString()} of $
                    {goal.targetAmount.toLocaleString()}
                  </span>
                  <span className="text-foreground font-medium">
                    {progress.toFixed(0)}%
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );

  const renderCreate = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4"
    >
      <button
        onClick={() => setStep("list")}
        className="flex items-center text-muted-foreground mb-6"
        type="button"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back
      </button>

      <h2 className="text-2xl font-bold text-foreground mb-2">
        Create Savings Goal
      </h2>
      <p className="text-muted-foreground mb-6">
        Set up a new savings goal to track your progress
      </p>

      <div className="space-y-6">
        {/* Goal Name */}
        <div>
          <label
            htmlFor="goalName"
            className="text-sm text-muted-foreground mb-1 block"
          >
            Goal Name
          </label>
          <Input
            id="goalName"
            value={goalName}
            onChange={(e) => setGoalName(e.target.value)}
            placeholder="e.g., Emergency Fund"
            className="h-14 rounded-xl"
          />
        </div>

        {/* Target Amount */}
        <div>
          <label
            htmlFor="targetAmount"
            className="text-sm text-muted-foreground mb-1 block"
          >
            Target Amount
          </label>
          <Input
            id="targetAmount"
            type="number"
            value={targetAmount}
            onChange={(e) => setTargetAmount(e.target.value)}
            placeholder="1000"
            className="h-14 rounded-xl"
          />
        </div>

        {/* Token Selection */}
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">
            Token
          </label>
          <button
            onClick={() => setShowTokenSelector(true)}
            className="w-full flex items-center justify-between p-4 bg-card rounded-xl border border-border"
            type="button"
          >
            {selectedToken ? (
              <div className="flex items-center gap-3">
                <TokenIcon symbol={selectedToken.icon} size={32} />
                <span className="font-medium">{selectedToken.symbol}</span>
              </div>
            ) : (
              <span className="text-muted-foreground">Select token</span>
            )}
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Lock Option */}
        <div className="bg-card rounded-xl p-4 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-muted-foreground" />
              <div>
                <p className="font-medium">Lock Savings</p>
                <p className="text-sm text-muted-foreground">
                  {"Can't withdraw until unlock date"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsLocked(!isLocked)}
              className={`w-12 h-7 rounded-full transition-colors ${
                isLocked ? "bg-primary" : "bg-muted"
              }`}
              type="button"
              aria-label={isLocked ? "Unlock" : "Lock"}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  isLocked ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>

          {isLocked && (
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground mb-3">Lock Duration</p>
              <div className="grid grid-cols-3 gap-2">
                {[30, 60, 90].map((days) => (
                  <button
                    key={days}
                    onClick={() => setLockDuration(days)}
                    className={`py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                      lockDuration === days
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                    type="button"
                  >
                    {days} days
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Button
        onClick={handleCreateGoal}
        disabled={!goalName || !targetAmount || !selectedToken}
        className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold mt-8"
      >
        Create Goal
      </Button>
    </motion.div>
  );

  const renderDetails = () => {
    if (!selectedGoal) return null;
    const progress = (selectedGoal.currentAmount / selectedGoal.targetAmount) * 100;

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="p-4"
      >
        <button
          onClick={() => setStep("list")}
          className="flex items-center text-muted-foreground mb-6"
          type="button"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Back
        </button>

        <div className="text-center mb-8">
          <TokenIcon
            symbol={selectedGoal.token.toLowerCase()}
            size={64}
            className="mx-auto mb-4"
          />
          <h2 className="text-2xl font-bold text-foreground">
            {selectedGoal.name}
          </h2>
          {selectedGoal.isLocked && selectedGoal.unlockDate && (
            <div className="flex items-center justify-center gap-2 text-amber-600 mt-2">
              <Lock className="w-4 h-4" />
              <span className="text-sm">
                Unlocks {formatDate(selectedGoal.unlockDate)}
              </span>
            </div>
          )}
        </div>

        {/* Progress */}
        <div className="bg-card rounded-2xl p-6 border border-border mb-6">
          <div className="text-center mb-4">
            <p className="text-4xl font-bold text-foreground">
              ${selectedGoal.currentAmount.toLocaleString()}
            </p>
            <p className="text-muted-foreground">
              of ${selectedGoal.targetAmount.toLocaleString()} {selectedGoal.token}
            </p>
          </div>
          <Progress value={progress} className="h-3 mb-2" />
          <p className="text-center text-sm text-muted-foreground">
            {progress.toFixed(1)}% complete
          </p>
        </div>

        {/* Details */}
        <div className="bg-card rounded-2xl p-4 border border-border space-y-4 mb-6">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Token</span>
            <span className="text-foreground">{selectedGoal.token}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Created</span>
            <span className="text-foreground">
              {formatDate(selectedGoal.createdAt)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status</span>
            <span
              className={selectedGoal.isLocked ? "text-amber-600" : "text-green-600"}
            >
              {selectedGoal.isLocked ? "Locked" : "Unlocked"}
            </span>
          </div>
          {selectedGoal.unlockDate && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Unlock Date</span>
              <span className="text-foreground">
                {formatDate(selectedGoal.unlockDate)}
              </span>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button className="w-full h-14 rounded-xl bg-primary text-primary-foreground font-semibold">
            Add Funds
          </Button>
          {selectedGoal.isLocked ? (
            <Button
              onClick={handleUnlock}
              variant="outline"
              className="w-full h-14 rounded-xl bg-transparent"
              disabled={
                selectedGoal.unlockDate
                  ? selectedGoal.unlockDate > new Date()
                  : false
              }
            >
              <Unlock className="w-4 h-4 mr-2" />
              {selectedGoal.unlockDate && selectedGoal.unlockDate > new Date()
                ? `Locked until ${formatDate(selectedGoal.unlockDate)}`
                : "Unlock Funds"}
            </Button>
          ) : (
            <Button variant="outline" className="w-full h-14 rounded-xl bg-transparent">
              Withdraw
            </Button>
          )}
        </div>
      </motion.div>
    );
  };

  const renderSuccess = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-4 text-center"
    >
      <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6 mt-8">
        <Check className="w-10 h-10 text-green-600" />
      </div>
      <h2 className="text-2xl font-bold text-foreground mb-2">Goal Created!</h2>
      <p className="text-muted-foreground mb-8">
        Your savings goal &quot;{goalName}&quot; has been created
      </p>

      <div className="bg-card rounded-2xl p-4 border border-border space-y-3 mb-8 text-left">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Target</span>
          <span className="text-foreground">
            {targetAmount} {selectedToken?.symbol}
          </span>
        </div>
        {isLocked && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Lock Duration</span>
            <span className="text-foreground">{lockDuration} days</span>
          </div>
        )}
      </div>

      <Button
        onClick={() => {
          setStep("list");
          setGoalName("");
          setTargetAmount("");
          setSelectedToken(null);
          setIsLocked(false);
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
      <div className="flex items-center justify-center p-4 border-b border-border">
        <h1 className="text-xl font-semibold">Savings</h1>
      </div>

      <AnimatePresence mode="wait">
        {step === "list" && renderList()}
        {step === "create" && renderCreate()}
        {step === "details" && renderDetails()}
        {step === "success" && renderSuccess()}
      </AnimatePresence>

      {/* Token Selector Modal */}
      {showTokenSelector && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-end">
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            className="w-full bg-card rounded-t-3xl p-6 max-h-[70vh] overflow-auto"
          >
            <h3 className="text-xl font-bold mb-4">Select Token</h3>
            <div className="space-y-2">
              {tokens.slice(0, 5).map((token) => (
                <button
                  key={token.id}
                  onClick={() => {
                    setSelectedToken(token);
                    setShowTokenSelector(false);
                  }}
                  className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-muted"
                  type="button"
                >
                  <TokenIcon symbol={token.icon} size={40} />
                  <div className="flex-1 text-left">
                    <p className="font-medium">{token.symbol}</p>
                    <p className="text-sm text-muted-foreground">{token.name}</p>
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
