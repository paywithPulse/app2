"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export interface Token {
  id: string;
  symbol: string;
  name: string;
  balance: number;
  usdValue: number;
  price: number;
  change24h: number;
  chain: string;
  icon: string;
}

export interface Transaction {
  id: string;
  type: "send" | "receive" | "swap" | "offramp";
  amount: number;
  token: string;
  toAddress?: string;
  fromAddress?: string;
  status: "pending" | "succeeded" | "failed";
  date: Date;
  hash: string;
  network: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  token: string;
  isLocked: boolean;
  unlockDate?: Date;
  createdAt: Date;
}

export interface LinkedWallet {
  id: string;
  name: string;
  address: string;
  type: "metamask" | "polkadot" | "subwallet";
  connected: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  address: string;
  pin?: string;
}

interface WalletContextType {
  user: User | null;
  tokens: Token[];
  transactions: Transaction[];
  savingsGoals: SavingsGoal[];
  linkedWallets: LinkedWallet[];
  isBalanceHidden: boolean;
  totalBalance: number;
  isOnboarded: boolean;
  hasWallet: boolean;
  setUser: (user: User | null) => void;
  toggleBalanceVisibility: () => void;
  setIsOnboarded: (value: boolean) => void;
  setHasWallet: (value: boolean) => void;
  addTransaction: (tx: Transaction) => void;
  addSavingsGoal: (goal: SavingsGoal) => void;
  updateSavingsGoal: (id: string, updates: Partial<SavingsGoal>) => void;
  addLinkedWallet: (wallet: LinkedWallet) => void;
  removeLinkedWallet: (id: string) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

const defaultTokens: Token[] = [
  {
    id: "1",
    symbol: "DOT",
    name: "Polkadot",
    balance: 1368.27,
    usdValue: 3572.01,
    price: 2.61,
    change24h: 0.05,
    chain: "Polkadot Parachain",
    icon: "polkadot",
  },
  {
    id: "2",
    symbol: "HDX",
    name: "HydraDX",
    balance: 57952.0,
    usdValue: 381.29,
    price: 0.0066,
    change24h: -0.02,
    chain: "Polkadot Parachain",
    icon: "hydradx",
  },
  {
    id: "3",
    symbol: "USDC",
    name: "USD Coin",
    balance: 1250.543,
    usdValue: 1250.54,
    price: 0.99,
    change24h: -0.01,
    chain: "Lisk",
    icon: "usdc",
  },
  {
    id: "4",
    symbol: "USDT",
    name: "Tether",
    balance: 500.0,
    usdValue: 500.0,
    price: 1.0,
    change24h: 0.01,
    chain: "Reef",
    icon: "usdt",
  },
  {
    id: "5",
    symbol: "USDT",
    name: "Tether",
    balance: 1875.0,
    usdValue: 1875.0,
    price: 1.0,
    change24h: 0.01,
    chain: "Aptos",
    icon: "usdt",
  },
  {
    id: "6",
    symbol: "USDT",
    name: "Tether",
    balance: 2463.43,
    usdValue: 2463.43,
    price: 1.0,
    change24h: 0.01,
    chain: "Polkadot",
    icon: "usdt",
  },
  {
    id: "7",
    symbol: "USDC",
    name: "USD Coin",
    balance: 800.0,
    usdValue: 800.0,
    price: 0.99,
    change24h: -0.01,
    chain: "Base",
    icon: "usdc",
  },
  {
    id: "8",
    symbol: "USDT",
    name: "Tether",
    balance: 187.0,
    usdValue: 187.0,
    price: 1.0,
    change24h: 0.01,
    chain: "Arbitrum",
    icon: "usdt",
  },
  {
    id: "9",
    symbol: "DAI",
    name: "DAI",
    balance: 300.25,
    usdValue: 294.25,
    price: 0.98,
    change24h: 0.04,
    chain: "Ethereum",
    icon: "dai",
  },
];

const defaultUser: User = {
  id: "1",
  name: "Emmy Cryptt",
  avatar: "/avatars/pixel-avatar.png",
  address: "0xF18D...4746",
};

export function WalletProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(defaultUser);
  const [tokens] = useState<Token[]>(defaultTokens);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [linkedWallets, setLinkedWallets] = useState<LinkedWallet[]>([]);
  const [isBalanceHidden, setIsBalanceHidden] = useState(false);
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [hasWallet, setHasWallet] = useState(false);

  const totalBalance = tokens.reduce((sum, token) => sum + token.usdValue, 0);

  const toggleBalanceVisibility = useCallback(() => {
    setIsBalanceHidden((prev) => !prev);
  }, []);

  const addTransaction = useCallback((tx: Transaction) => {
    setTransactions((prev) => [tx, ...prev]);
  }, []);

  const addSavingsGoal = useCallback((goal: SavingsGoal) => {
    setSavingsGoals((prev) => [...prev, goal]);
  }, []);

  const updateSavingsGoal = useCallback(
    (id: string, updates: Partial<SavingsGoal>) => {
      setSavingsGoals((prev) =>
        prev.map((goal) => (goal.id === id ? { ...goal, ...updates } : goal))
      );
    },
    []
  );

  const addLinkedWallet = useCallback((wallet: LinkedWallet) => {
    setLinkedWallets((prev) => [...prev, wallet]);
  }, []);

  const removeLinkedWallet = useCallback((id: string) => {
    setLinkedWallets((prev) => prev.filter((w) => w.id !== id));
  }, []);

  return (
    <WalletContext.Provider
      value={{
        user,
        tokens,
        transactions,
        savingsGoals,
        linkedWallets,
        isBalanceHidden,
        totalBalance,
        isOnboarded,
        hasWallet,
        setUser,
        toggleBalanceVisibility,
        setIsOnboarded,
        setHasWallet,
        addTransaction,
        addSavingsGoal,
        updateSavingsGoal,
        addLinkedWallet,
        removeLinkedWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
