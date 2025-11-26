import React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TermsOfServiceProps {
  onClose: () => void;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className="text-2xl font-bold text-white">Terms of Service</h2>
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
              1. Agreement to Terms
            </h3>
            <p>
              By accessing or using QuantumChat, you agree to be bound by these
              Terms of Service and all applicable laws and regulations.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              2. Description of Service
            </h3>
            <p>
              QuantumChat provides quantum-safe encrypted messaging services
              using:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>End-to-end encryption using Kyber-512 KEM</li>
              <li>Secure user authentication</li>
              <li>Message storage and delivery</li>
              <li>Profile management</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              3. User Responsibilities
            </h3>
            <div className="space-y-3">
              <p>You are responsible for:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Maintaining the confidentiality of your account credentials
                </li>
                <li>All activities that occur under your account</li>
                <li>Ensuring your messages comply with applicable laws</li>
                <li>
                  Not using the service for any illegal or unauthorized purpose
                </li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              4. Intellectual Property
            </h3>
            <p>
              The service, including all associated features and functionality,
              is protected by copyright, trademark, and other laws. Our
              trademarks and trade dress may not be used without our prior
              written permission.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              5. Privacy and Security
            </h3>
            <div className="space-y-3">
              <p>We implement quantum-safe security measures including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Kyber-512 KEM for message encryption</li>
                <li>Secure password hashing</li>
                <li>Encrypted storage of private keys</li>
                <li>Regular security updates</li>
              </ul>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              6. Service Modifications
            </h3>
            <p>
              We reserve the right to modify or discontinue the service with or
              without notice. We shall not be liable to you or any third party
              for any modification, suspension, or discontinuance of the
              service.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              7. Termination
            </h3>
            <p>
              We may terminate or suspend your account and access to the service
              immediately, without prior notice or liability, for any reason,
              including breach of these Terms.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              8. Limitation of Liability
            </h3>
            <p>
              To the maximum extent permitted by law, we shall not be liable for
              any indirect, incidental, special, consequential, or punitive
              damages resulting from your use of the service.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              9. Changes to Terms
            </h3>
            <p>
              We reserve the right to update these terms at any time. Continued
              use of the service after any modifications indicates your
              acceptance of the updated terms.
            </p>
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

export default TermsOfService;
