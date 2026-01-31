"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowLeft,
  User,
  Shield,
  Bell,
  Moon,
  Globe,
  HelpCircle,
  LogOut,
  ChevronRight,
  Camera,
  Mail,
  Phone,
  Lock,
  Eye,
  EyeOff,
  Fingerprint,
  Smartphone,
  FileText,
  MessageCircle,
  Check,
  X,
} from "lucide-react";
import Image from "next/image";

type SettingsView =
  | "main"
  | "profile"
  | "security"
  | "notifications"
  | "preferences"
  | "help"
  | "change-password"
  | "two-factor";

interface SettingsScreenProps {
  onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [view, setView] = useState<SettingsView>("main");
  const [darkMode, setDarkMode] = useState(false);
  const [biometrics, setBiometrics] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [priceAlerts, setPriceAlerts] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+234 801 234 5678",
  });

  if (view === "profile") {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-4 p-4 bg-card">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("main")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Edit Profile</h1>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-6">
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#4A90E2] to-[#00D4AA] flex items-center justify-center">
                <span className="text-3xl font-bold text-white">JD</span>
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <Camera className="w-4 h-4 text-primary-foreground" />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
                className="bg-card border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  className="bg-card border-border pl-10"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="phone"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
                  className="bg-card border-border pl-10"
                />
              </div>
            </div>
          </div>

          <Button className="w-full bg-gradient-to-r from-[#4A90E2] to-[#00D4AA] text-white">
            Save Changes
          </Button>
        </div>
      </div>
    );
  }

  if (view === "security") {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-4 p-4 bg-card">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("main")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Security</h1>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          <Card className="p-4">
            <button
              onClick={() => setView("change-password")}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-primary" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Change Password</p>
                  <p className="text-sm text-muted-foreground">
                    Update your password
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button
              onClick={() => setView("two-factor")}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Smartphone className="w-5 h-5 text-accent" />
                </div>
                <div className="text-left">
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">
                    {twoFactorEnabled ? "Enabled" : "Not enabled"}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center">
                  <Fingerprint className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="font-medium">Biometric Login</p>
                  <p className="text-sm text-muted-foreground">
                    Use fingerprint or Face ID
                  </p>
                </div>
              </div>
              <Switch checked={biometrics} onCheckedChange={setBiometrics} />
            </div>
          </Card>

          <Card className="p-4 space-y-4">
            <h3 className="font-medium">Active Sessions</h3>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">iPhone 14 Pro</p>
                  <p className="text-xs text-muted-foreground">
                    Current device
                  </p>
                </div>
              </div>
              <span className="text-xs text-green-500">Active</span>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (view === "change-password") {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-4 p-4 bg-card">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("security")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Change Password</h1>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">Current Password</Label>
            <div className="relative">
              <Input
                id="current-password"
                type={showCurrentPassword ? "text" : "password"}
                placeholder="Enter current password"
                className="bg-card border-border pr-10"
              />
              <button
                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showCurrentPassword ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="new-password">New Password</Label>
            <div className="relative">
              <Input
                id="new-password"
                type={showNewPassword ? "text" : "password"}
                placeholder="Enter new password"
                className="bg-card border-border pr-10"
              />
              <button
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {showNewPassword ? (
                  <EyeOff className="w-4 h-4 text-muted-foreground" />
                ) : (
                  <Eye className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirm New Password</Label>
            <Input
              id="confirm-password"
              type="password"
              placeholder="Confirm new password"
              className="bg-card border-border"
            />
          </div>

          <div className="space-y-2 pt-2">
            <p className="text-sm text-muted-foreground">
              Password requirements:
            </p>
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm">
                <Check className="w-4 h-4 text-green-500" />
                <span>At least 8 characters</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <X className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  One uppercase letter
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <X className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">One number</span>
              </div>
            </div>
          </div>

          <Button className="w-full bg-gradient-to-r from-[#4A90E2] to-[#00D4AA] text-white mt-4">
            Update Password
          </Button>
        </div>
      </div>
    );
  }

  if (view === "two-factor") {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-4 p-4 bg-card">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("security")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Two-Factor Authentication</h1>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h2 className="font-semibold">
              Add Extra Security to Your Account
            </h2>
            <p className="text-sm text-muted-foreground">
              Two-factor authentication adds an extra layer of security to your
              account by requiring a code in addition to your password.
            </p>
          </div>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Authenticator App</p>
                  <p className="text-sm text-muted-foreground">
                    Use Google Authenticator or similar
                  </p>
                </div>
              </div>
              <Switch
                checked={twoFactorEnabled}
                onCheckedChange={setTwoFactorEnabled}
              />
            </div>
          </Card>

          {twoFactorEnabled && (
            <div className="space-y-4">
              <p className="text-sm text-center text-muted-foreground">
                Scan this QR code with your authenticator app
              </p>
              <div className="w-48 h-48 mx-auto bg-card rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                <span className="text-muted-foreground text-sm">QR Code</span>
              </div>
              <div className="space-y-2">
                <Label htmlFor="verify-code">Enter Verification Code</Label>
                <Input
                  id="verify-code"
                  placeholder="000000"
                  className="bg-card border-border text-center text-2xl tracking-widest"
                  maxLength={6}
                />
              </div>
              <Button className="w-full bg-gradient-to-r from-[#4A90E2] to-[#00D4AA] text-white">
                Verify & Enable
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (view === "notifications") {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-4 p-4 bg-card">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("main")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Notifications</h1>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Receive push notifications
                  </p>
                </div>
              </div>
              <Switch
                checked={pushNotifications}
                onCheckedChange={setPushNotifications}
              />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">
                    Receive email updates
                  </p>
                </div>
              </div>
              <Switch
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
              />
            </div>
          </Card>

          <h3 className="font-medium pt-4">Alert Types</h3>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Transaction Alerts</p>
                <p className="text-sm text-muted-foreground">
                  Get notified for all transactions
                </p>
              </div>
              <Switch
                checked={transactionAlerts}
                onCheckedChange={setTransactionAlerts}
              />
            </div>
          </Card>

          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Price Alerts</p>
                <p className="text-sm text-muted-foreground">
                  Get notified of price changes
                </p>
              </div>
              <Switch checked={priceAlerts} onCheckedChange={setPriceAlerts} />
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (view === "preferences") {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-4 p-4 bg-card">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("main")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Preferences</h1>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-muted-foreground">
                    Switch to dark theme
                  </p>
                </div>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
          </Card>

          <Card className="p-4">
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">Language</p>
                  <p className="text-sm text-muted-foreground">English (US)</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-lg">$</span>
                <div className="text-left">
                  <p className="font-medium">Default Currency</p>
                  <p className="text-sm text-muted-foreground">USD</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>
        </div>
      </div>
    );
  }

  if (view === "help") {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="flex items-center gap-4 p-4 bg-card">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("main")}
            className="rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-lg font-semibold">Help & Support</h1>
        </div>

        <div className="flex-1 overflow-auto p-4 space-y-4">
          <Card className="p-4">
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">FAQs</p>
                  <p className="text-sm text-muted-foreground">
                    Frequently asked questions
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">Live Chat</p>
                  <p className="text-sm text-muted-foreground">
                    Chat with support team
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">Email Support</p>
                  <p className="text-sm text-muted-foreground">
                    support@pulse.app
                  </p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">Terms of Service</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button className="w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-muted-foreground" />
                <div className="text-left">
                  <p className="font-medium">Privacy Policy</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <div className="text-center pt-4">
            <p className="text-sm text-muted-foreground">Pulse v1.0.0</p>
          </div>
        </div>
      </div>
    );
  }

  // Main settings view
  return (
    <div className="flex flex-col h-full bg-background">
      <div className="flex items-center gap-4 p-4 bg-card">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <h1 className="text-lg font-semibold">Settings</h1>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* Profile Section */}
        <Card className="p-4">
          <button
            onClick={() => setView("profile")}
            className="w-full flex items-center gap-4"
          >
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#4A90E2] to-[#00D4AA] flex items-center justify-center">
              <span className="text-xl font-bold text-white">JD</span>
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold">{profile.name}</p>
              <p className="text-sm text-muted-foreground">{profile.email}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </Card>

        {/* Settings Options */}
        <div className="space-y-2">
          <Card className="p-4">
            <button
              onClick={() => setView("security")}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium">Security</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button
              onClick={() => setView("notifications")}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-accent" />
                </div>
                <span className="font-medium">Notifications</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button
              onClick={() => setView("preferences")}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-orange-500" />
                </div>
                <span className="font-medium">Preferences</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>

          <Card className="p-4">
            <button
              onClick={() => setView("help")}
              className="w-full flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-blue-500" />
                </div>
                <span className="font-medium">Help & Support</span>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </Card>
        </div>

        {/* Logout */}
        <Card className="p-4 mt-4">
          <button className="w-full flex items-center gap-3 text-destructive">
            <div className="w-10 h-10 rounded-full bg-destructive/10 flex items-center justify-center">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="font-medium">Log Out</span>
          </button>
        </Card>

        <p className="text-center text-sm text-muted-foreground pt-4">
          Pulse v1.0.0
        </p>
      </div>
    </div>
  );
}
