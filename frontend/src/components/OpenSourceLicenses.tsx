import React from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OpenSourceLicensesProps {
  onClose: () => void;
}

const OpenSourceLicenses: React.FC<OpenSourceLicensesProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl w-full max-w-4xl h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <h2 className="text-2xl font-bold text-white">
            Open Source Licenses
          </h2>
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
              Core Dependencies
            </h3>

            <div className="space-y-6">
              <div className="border border-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white">liboqs</h4>
                <p className="text-sm text-gray-400 mt-1">
                  Open Quantum Safe Library
                </p>
                <p className="mt-2">Licensed under MIT License</p>
              </div>

              <div className="border border-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white">liboqs-python</h4>
                <p className="text-sm text-gray-400 mt-1">
                  Python bindings for liboqs
                </p>
                <p className="mt-2">Licensed under MIT License</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              Backend Dependencies
            </h3>
            <div className="space-y-4">
              <div className="border border-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white">FastAPI Framework</h4>
                <p className="text-sm text-gray-400 mt-1">Version: 0.104.1</p>
                <p className="mt-2">Licensed under MIT License</p>
              </div>

              <div className="border border-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white">SQLAlchemy</h4>
                <p className="text-sm text-gray-400 mt-1">Version: 1.4.54</p>
                <p className="mt-2">Licensed under MIT License</p>
              </div>

              <div className="border border-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white">Pydantic</h4>
                <p className="text-sm text-gray-400 mt-1">Version: 2.11.6</p>
                <p className="mt-2">Licensed under MIT License</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              Frontend Dependencies
            </h3>
            <div className="space-y-4">
              <div className="border border-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white">React</h4>
                <p className="text-sm text-gray-400 mt-1">Version: 18.3.1</p>
                <p className="mt-2">Licensed under MIT License</p>
              </div>

              <div className="border border-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white">
                  Radix UI Components
                </h4>
                <p className="text-sm text-gray-400 mt-1">
                  Various UI components
                </p>
                <p className="mt-2">Licensed under MIT License</p>
              </div>

              <div className="border border-white/10 rounded-lg p-4">
                <h4 className="font-semibold text-white">Tailwind CSS</h4>
                <p className="text-sm text-gray-400 mt-1">Version: 3.4.11</p>
                <p className="mt-2">Licensed under MIT License</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-4">
              Additional Licenses
            </h3>
            <p>
              For a complete list of dependencies and their licenses, please
              visit our GitHub repository or refer to the package.json and
              requirements.txt files.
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

export default OpenSourceLicenses;
