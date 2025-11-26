import { ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useRef } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Settings as SettingsIcon, User, Shield, Lock, Info, X } from 'lucide-react';
import ResetPassword from '../pages/ResetPassword';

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
  const [showForget, setShowForget] = useState(false);
  const [showResetPasswordModal, setShowResetPasswordModal] = useState(false);
  const passwordDropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const handleResetPassword = () => {
    setShowForget(false); // Close the dropdown
    setShowResetPasswordModal(true); // Open the reset password modal
  };

  const handleCloseResetPassword = () => {
    setShowResetPasswordModal(false);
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
            <Tabs defaultValue="general" className="h-full flex flex-col">
              <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-white/10">
                <TabsTrigger value="general" className="flex items-center space-x-2">
                  <User className="w-4 h-4" />
                  <span>General</span>
                </TabsTrigger>
                <TabsTrigger value="security" className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span>Security</span>
                </TabsTrigger>
                <TabsTrigger value="encryption" className="flex items-center space-x-2">
                  <Lock className="w-4 h-4" />
                  <span>Encryption</span>
                </TabsTrigger>
                <TabsTrigger value="about" className="flex items-center space-x-2">
                  <Info className="w-4 h-4" />
                  <span>About</span>
                </TabsTrigger>
              </TabsList>

              <div className="flex-1 mt-6 overflow-y-auto">
                <TabsContent value="general" className="space-y-6">
                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Appearance</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">Dark Mode</p>
                          <p className="text-gray-400 text-sm">Toggle dark theme</p>
                        </div>
                        <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Notifications</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">Desktop Notifications</p>
                          <p className="text-gray-400 text-sm">Receive notifications for new messages</p>
                        </div>
                        <Switch checked={notifications} onCheckedChange={setNotifications} />
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="security" className="space-y-6">
                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Authentication</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">Two-Factor Authentication</p>
                          <p className="text-gray-400 text-sm">Add an extra layer of security</p>
                        </div>
                        <Switch checked={twoFactorAuth} onCheckedChange={setTwoFactorAuth} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">Auto-Lock</p>
                          <p className="text-gray-400 text-sm">Lock app after 30 minutes of inactivity</p>
                        </div>
                        <Switch checked={autoLock} onCheckedChange={setAutoLock} />
                      </div>
                    </div>
                    
                    {/* Password Management Section */}
                    <div className="flex items-center mt-6 justify-between">
                      <div className="relative w-full" ref={passwordDropdownRef}>
                        <div className="flex justify-between items-center">
                          <div
                            className="cursor-pointer"
                            onClick={() => setShowForget(!showForget)}
                          >
                            <h3 className="text-white font-medium">
                              Manage Password
                            </h3>
                            <p className="text-gray-400 text-sm">
                              Change your account password
                            </p>
                          </div>
                          <ChevronDown
                            onClick={() => setShowForget(!showForget)}
                            className={`h-6 w-6 text-gray-400 transition-transform duration-200 cursor-pointer ${
                              showForget ? 'rotate-180' : ''
                            }`}
                          />
                        </div>

                        {/* Dropdown Menu */}
                        {showForget && (
                          <div className="bg-white/5 mt-3 rounded-lg p-4 border border-white/10">
                            <div className="space-y-3">
                              <Button
                                variant="outline"
                                className="w-full hover:bg-cyan-600/20 hover:border-cyan-400"
                                onClick={handleResetPassword}
                              >
                                Change Password
                              </Button>
                              <Button
                                variant="outline"
                                onClick={() => setShowForget(false)}
                                className="w-full hover:bg-gray-600/20"
                              >
                                Cancel
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Session Management</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full">
                        View Active Sessions
                      </Button>
                      <Button variant="destructive" className="w-full">
                        Logout from All Devices
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="encryption" className="space-y-6">
                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Quantum Encryption</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">Kyber KEM Encryption</p>
                          <p className="text-gray-400 text-sm">Post-quantum cryptographic protection</p>
                        </div>
                        <Switch checked={quantumEncryption} onCheckedChange={setQuantumEncryption} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-medium">Automatic Key Rotation</p>
                          <p className="text-gray-400 text-sm">Rotate encryption keys every 24 hours</p>
                        </div>
                        <Switch checked={keyRotation} onCheckedChange={setKeyRotation} />
                      </div>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Key Management</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full">
                        Export Public Key
                      </Button>
                      <Button variant="outline" className="w-full">
                        Regenerate Key Pair
                      </Button>
                      <Button variant="destructive" className="w-full">
                        Reset All Keys
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="about" className="space-y-6">
                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">QuantumChat</h3>
                    <div className="space-y-3">
                      <p className="text-gray-300">Version: 1.0.0</p>
                      <p className="text-gray-300">Build: 2024.06.001</p>
                      <p className="text-gray-300">Protocol: Kyber-512 KEM</p>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Privacy & Terms</h3>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        Privacy Policy
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Terms of Service
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Open Source Licenses
                      </Button>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-lg p-6 border border-white/10">
                    <h3 className="text-lg font-semibold text-white mb-4">Feedback</h3>
                    <Textarea
                      placeholder="Share your feedback about QuantumChat..."
                      className="bg-white/5 border-white/20 text-white placeholder-gray-400"
                    />
                    <Button className="mt-3">Send Feedback</Button>
                  </div>
                </TabsContent>
              </div>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Reset Password Modal */}
      {showResetPasswordModal && (
        <ResetPassword 
          onClose={handleCloseResetPassword}
          isModal={true}
        />
      )}
    </>
  );
};

export default Settings;