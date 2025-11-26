import { ChevronDown } from "lucide-react";
import { authService, userService } from "../services/api";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  Settings as SettingsIcon,
  User,
  Shield,
  Lock,
  Info,
  X,
} from "lucide-react";
import ResetPassword from "../pages/ResetPassword";
import PrivacyPolicy from "./PrivacyPolicy";
import TermsOfService from "./TermsOfService";
import OpenSourceLicenses from "./OpenSourceLicenses";

interface SettingsProps {
  onClose: () => void;
}

const Settings = ({ onClose }: SettingsProps) => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [autoLock, setAutoLock] = useState(true);
  const [quantumEncryption, setQuantumEncryption] = useState(true);
  const [keyRotation, setKeyRotation] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);
  const [showTermsOfService, setShowTermsOfService] = useState(false);
  const [showOpenSourceLicenses, setShowOpenSourceLicenses] = useState(false);
  const navigate = useNavigate();

  const handleResetPassword = () => {
    setShowResetPasswordModal(true); // Open the reset password modal
  };

  const handleCloseResetPassword = () => {
    setShowResetPasswordModal(false);
  };

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your account? This action cannot be undone and will permanently delete all your messages and data."
    );
    
    if (confirmed) {
      try {
        await userService.deleteAccount();
        authService.logout();
        navigate("/login");
      } catch (error) {
        console.error("Failed to delete account:", error);
      }
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl w-full max-w-4xl h-[600px] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/20">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-cyan-400 to-blue-500 p-2 rounded-lg">
                <SettingsIcon className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">Settings</h2>
            </div>
            <Button
              onClick={onClose}
              variant="ghost"
              size="icon"
              className="text-gray-400 hover:text-white hover:bg-white/10"
            >
              <X className="w-6 h-6" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-hidden">
            <Tabs defaultValue="security" className="h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-2 bg-white/5 border border-white/10">
                <TabsTrigger
                  value="security"
                  className="flex items-center space-x-2"
                >
                  <Shield className="w-4 h-4" />
                  <span>Security</span>
                </TabsTrigger>

                <TabsTrigger
                  value="about"
                  className="flex items-center space-x-2"
                >
                  <Info className="w-4 h-4" />
                  <span>About</span>
                </TabsTrigger>
              </TabsList>

              <div className="flex-1 mt-6 overflow-y-auto">
                <TabsContent value="security" className="space-y-6">
                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    {/* Password Management Section */}
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-medium">
                          Manage Password
                        </h3>
                        <p className="text-gray-400 text-sm">
                          Change your account password
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        className="hover:bg-white/5"
                        onClick={handleResetPassword}
                      >
                        Change Password
                      </Button>
                    </div>
                  </div>

                  {/* Delete Account Section */}
                  <div className="bg-red-500/10 rounded-lg p-6 border border-red-500/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-red-400 font-medium">Delete Account</h3>
                        <p className="text-gray-400 text-sm">
                          Permanently delete your account and all data
                        </p>
                      </div>
                      <Button
                        variant="destructive"
                        onClick={handleDeleteAccount}
                      >
                        Delete Account
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="about" className="space-y-6">
                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      QuantumChat
                    </h3>
                    <div className="space-y-3">
                      <p className="text-gray-300">Version: 1.0.0</p>
                      <p className="text-gray-300">Build: 2024.06.001</p>
                      <p className="text-gray-300">Protocol: Kyber-512 KEM</p>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      Privacy & Terms
                    </h3>
                    <div className="space-y-3">
                      <Button
                        variant="outline"
                        className="w-full justify-start hover:bg-white/5"
                        onClick={() => setShowPrivacyPolicy(true)}
                      >
                        Privacy Policy
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full justify-start hover:bg-white/5"
                        onClick={() => setShowTermsOfService(true)}
                      >
                        Terms of Service
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full justify-start hover:bg-white/5"
                        onClick={() => setShowOpenSourceLicenses(true)}
                      >
                        Open Source Licenses
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Reset Password Modal */}
      {showResetPasswordModal && (
        <ResetPassword onClose={handleCloseResetPassword} isModal={true} />
      )}

      {showPrivacyPolicy && (
        <PrivacyPolicy onClose={() => setShowPrivacyPolicy(false)} />
      )}

      {showTermsOfService && (
        <TermsOfService onClose={() => setShowTermsOfService(false)} />
      )}

      {showOpenSourceLicenses && (
        <OpenSourceLicenses onClose={() => setShowOpenSourceLicenses(false)} />
      )}
    </>
  );
};

export default Settings;
