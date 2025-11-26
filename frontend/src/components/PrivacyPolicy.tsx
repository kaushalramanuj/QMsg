import React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PrivacyPolicyProps {
  onClose: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className="text-2xl font-bold text-white">Privacy Policy</h2>
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="text-gray-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 p-6 overflow-y-auto text-gray-200 space-y-6">
          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              1. Information We Collect
            </h3>
            <div className="space-y-3">
              <p>We collect and process the following information:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Account Information:</strong> Username, email address,
                  and securely hashed password
                </li>
                <li>
                  <strong>Profile Information:</strong> Optional profile photo
                </li>
                <li>
                  <strong>Security Keys:</strong> Quantum-safe encryption keys
                  (Kyber-512 KEM) for secure messaging
                </li>
                <li>
                  <strong>Messages:</strong> End-to-end encrypted message
                  content between users
                </li>
                <li>
                  <strong>Usage Data:</strong> Session information and basic
                  interaction data
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              2. How We Use Your Information
            </h3>
            <div className="space-y-3">
              <p>Your information is used to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide secure messaging services</li>
                <li>Authenticate and maintain your account</li>
                <li>Enable quantum-safe encrypted communication</li>
                <li>Improve our services and user experience</li>
                <li>Send important account notifications</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              3. Data Security
            </h3>
            <div className="space-y-3">
              <p>We implement strong security measures including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Quantum-safe encryption (Kyber-512 KEM) for messages</li>
                <li>Secure password hashing using bcrypt</li>
                <li>End-to-end encryption for all messages</li>
                <li>Encrypted storage of private keys</li>
                <li>Secure session management</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              4. Data Storage and Retention
            </h3>
            <div className="space-y-3">
              <p>We store:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Profile photos in secure cloud storage</li>
                <li>Encrypted messages until deleted by users</li>
                <li>Account information until account deletion</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              5. Your Rights
            </h3>
            <div className="space-y-3">
              <p>You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access your personal data</li>
                <li>Update or correct your information</li>
                <li>Delete your account and associated data</li>
                <li>Export your data</li>
                <li>Opt-out of non-essential communications</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              6. Contact Us
            </h3>
            <p>
              For privacy-related questions or concerns, please contact us at:
            </p>
            <p className="mt-2">Email: privacy@quantumchat.example</p>
          </section>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-white/20">
          <div className="flex justify-end space-x-4">
            <Button
              onClick={onClose}
              className="hover:bg-cyan-600/20 hover:border-cyan-400"
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
