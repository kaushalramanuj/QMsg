import { useState } from "react";
import { Lock, Eye, EyeOff, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { userService } from "../services/api.ts";
import { asset } from "../assets/assets.js";

function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}

interface ResetPasswordProps {
  onClose?: () => void; // Optional for modal usage
  isModal?: boolean; // Flag to determine if it's used as modal
}

const ResetPassword = ({ onClose, isModal = false }: ResetPasswordProps) => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast({
        title: "Missing fields",
        description: "Please fill in all password fields",
        variant: "destructive",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "New password and confirm password must match",
        variant: "destructive",
      });
      return;
    }

    // Strong password validation
    if (!isStrongPassword(newPassword)) {
      toast({
        title: "Weak password",
        description:
          "Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character.",
        variant: "destructive",
      });
      return;
    }

    if (oldPassword === newPassword) {
      toast({
        title: "Same password",
        description: "New password cannot be the same as old password",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      // Call the change password API
      await userService.changePassword(oldPassword, newPassword);
      
      toast({
        title: "Password updated successfully",
        description: "Your password has been changed",
      });

      // Clear form
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
      
      // Close modal if it's being used as a modal, otherwise navigate back
      if (onClose) {
        onClose();
      } else {
        navigate("/dashboard");
      }
      
    } catch (error: any) {
      toast({
        title: "Password update failed",
        description: error.message || "Failed to update password",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = () => {
    if (isModal && onClose) {
      // If it's a modal, close it first then navigate
      onClose();
      setTimeout(() => {
        navigate("/forgot-password");
      }, 100);
    } else {
      // If it's a standalone page, navigate directly
      navigate("/forgot-password");
    }
  };

  const content = (
    <div className={`bg-black/50 backdrop-blur-sm rounded-2xl p-8 w-full max-w-md border border-white/20 shadow-2xl ${isModal ? 'relative' : ''}`}>
      {/* Close button for modal */}
      {isModal && onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      )}

      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="h-20 w-20 bg-white p-1 rounded-full">
            <img src={asset.quantum_logo} alt="Quantum Logo" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">
          Change Password
        </h1>
        <p className="text-gray-300">Update your account password</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Old Password */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Current Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type={showOldPassword ? "text" : "password"}
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="Enter current password"
              required
            />
            <button
              type="button"
              onClick={() => setShowOldPassword(!showOldPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showOldPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* New Password */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            New Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type={showNewPassword ? "text" : "password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              placeholder="Enter new password"
              required
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showNewPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Confirm New Password */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Confirm New Password
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`w-full pl-10 pr-12 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all ${
                confirmPassword && newPassword !== confirmPassword 
                  ? 'border-red-500 focus:border-red-500' 
                  : 'border-white/20'
              }`}
              placeholder="Confirm new password"
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          {/* Password validation feedback */}
          {confirmPassword && (
            <div className="mt-2">
              {newPassword !== confirmPassword ? (
                <p className="text-red-400 text-sm">❌ Passwords do not match</p>
              ) : (
                <p className="text-green-400 text-sm">✅ Passwords match</p>
              )}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={
            isLoading || 
            !oldPassword || 
            !newPassword || 
            !confirmPassword || 
            newPassword !== confirmPassword
          }
          className="w-full bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-medium hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
              Updating Password...
            </>
          ) : (
            "Update Password"
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-300">
          Don't Remember your Current Password?{" "}
          <button
            onClick={handleForgotPassword}
            className="text-cyan-600 hover:underline font-medium"
          >
            Forgot Password
          </button>
        </p>
      </div>
    </div>
  );

  // If it's a modal, wrap in overlay
  if (isModal) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        {content}
      </div>
    );
  }

  // If it's a standalone page, use full screen layout
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-800 via-purple-900 to-slate-800 p-4">
      {content}
    </div>
  );
};

export default ResetPassword;