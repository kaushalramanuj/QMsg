import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Mail, KeyRound, ArrowLeft, Lock } from 'lucide-react';
import { asset } from '../assets/assets';
import { userService } from '../services/api';

function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}

const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState<'email' | 'otp' | 'password'>('email'); // Start with email step
  const [isLoading, setIsLoading] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const navigate = useNavigate();
  const { toast } = useToast();

  const startCountdown = (seconds: number) => {
    setCountdown(seconds);
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
  
    try {
      const response = await userService.forgotPassword(email);
      toast({
        title: "OTP sent!",
        description: response.message || "We've sent an OTP to your email address.",
      });
      setStep('otp');
      startCountdown(response.expires_in || 300); // Default 5 minutes if not provided
    } catch (err: any) {
      // Check for 404 error (email not registered)
      if (err.response && err.response.status === 404) {
        toast({
          title: "Email not found",
          description: "This email is not registered. Please check and try again.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: err.response?.data?.detail || 'Failed to send OTP. Please try again.',
          variant: "destructive",
        });
      }
      // Do NOT proceed to OTP step
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      await userService.verifyOTP(email, otp);
      toast({
        title: "OTP verified!",
        description: "Please enter your new password.",
      });
      setStep('password');
    } catch (err: any) {
      toast({
        title: "Invalid OTP",
        description: err.response?.data?.detail || 'Please check the OTP and try again.',
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if passwords match
    if (newPassword !== confirmPassword) {
      toast({
        title: "Passwords don't match",
        description: "Please make sure both passwords are identical.",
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
    
    setIsLoading(true);
    
    try {
      await userService.resetPassword(email, otp, newPassword);
      toast({
        title: "Password reset successful!",
        description: "Your password has been updated. Redirecting to login...",
      });
      // Redirect to login after 2 seconds
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.response?.data?.detail || 'Failed to reset password. Please try again.',
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) return;
    
    setIsLoading(true);
    try {
      const response = await userService.forgotPassword(email);
      toast({
        title: "OTP resent!",
        description: "A new OTP has been sent to your email.",
      });
      startCountdown(response.expires_in || 300);
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.response?.data?.detail || 'Failed to resend OTP.',
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getStepContent = () => {
    switch (step) {
      case 'email':
        return {
          title: "Reset Password",
          description: "Enter your email to receive an OTP",
          form: (
            <>
              {/* Warning message */}
              <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-3 mb-4 rounded">
                <strong>Important:</strong><br />
                If you reset your password, <span className="font-semibold">you will not be able to see your old messages anymore.</span><br />
                Only new messages sent after the reset will be available.
              </div>
              <form onSubmit={handleRequestOTP} className="space-y-4">
                <div className="space-y-2 text-white">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="text-black"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-cyan-500 quantum-gradient hover:bg-cyan-600 hover:scale-105 transition-all shadow-lg"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Sending OTP...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      Send OTP
                    </div>
                  )}
                </Button>
              </form>
            </>
          )
        };
      
      case 'otp':
        return {
          title: "Verify OTP",
          description: "Enter the 6-digit code sent to your email",
          form: (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div className="space-y-2 text-white">
                <Label htmlFor="otp">Verification Code</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                  maxLength={6}
                  className="text-black text-center text-lg tracking-widest"
                />
                <p className="text-xs text-muted-foreground text-center">
                  Code sent to {email}
                </p>
                {countdown > 0 && (
                  <p className="text-sm text-gray-300 text-center">
                    OTP expires in {Math.floor(countdown / 60)}:{(countdown % 60).toString().padStart(2, '0')}
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-cyan-500 hover:bg-cyan-600 hover:scale-105 transition-all shadow-lg"
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Verifying...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <KeyRound className="h-4 w-4" />
                    Verify OTP
                  </div>
                )}
              </Button>
              
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setStep('email')}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={handleResendOTP}
                  disabled={countdown > 0 || isLoading}
                >
                  Resend OTP
                </Button>
              </div>
            </form>
          )
        };
      
      case 'password':
        return {
          title: "New Password",
          description: "Enter and confirm your new password",
          form: (
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div className="space-y-2 text-white">
                <Label htmlFor="new-password">New Password</Label>
                <Input
                  id="new-password"
                  type="password"
                  placeholder="Enter your new password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  className="text-black"
                />
              </div>
              
              <div className="space-y-2 text-white">
                <Label htmlFor="confirm-password">Confirm Password</Label>
                <Input
                  id="confirm-password"
                  type="password"
                  placeholder="Confirm your new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className={`text-black ${
                    confirmPassword && newPassword !== confirmPassword 
                      ? 'border-red-500 focus:border-red-500' 
                      : ''
                  }`}
                />
                {confirmPassword && newPassword !== confirmPassword && (
                  <p className="text-red-400 text-xs">Passwords do not match</p>
                )}
                {confirmPassword && newPassword === confirmPassword && newPassword.length > 0 && (
                  <p className="text-green-400 text-xs">Passwords match ✓</p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="w-full bg-cyan-500 hover:bg-cyan-600 hover:scale-105 transition-all shadow-lg"
                disabled={isLoading || !newPassword || !confirmPassword || newPassword !== confirmPassword}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Resetting...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Lock className="h-4 w-4" />
                    Reset Password
                  </div>
                )}
              </Button>
              
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => setStep('otp')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to OTP
              </Button>
            </form>
          )
        };
      
      default:
        return null;
    }
  };

  const currentStep = getStepContent();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-800 via-purple-900 to-slate-800 p-4">
      <Card className="w-full max-w-md inset-0 bg-black/50 backdrop-blur-sm relative z-10 border border-white/20">
        <CardHeader className="text-center override-border-none">
          <div className="flex items-center justify-center mb-0">
            <div className="bg-white p-1 rounded-full">
              <img src={asset.quantum_logo} alt="" className="w-16 h-16 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl text-white font-bold bg-clip-text">
            {currentStep?.title}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {currentStep?.description}
          </CardDescription>
        </CardHeader>
        
        <CardContent>
          {currentStep?.form}
          
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Remember your password?{' '}
              <Link to="/login" className="text-primary text-cyan-500 hover:underline font-medium">
                Back to Login
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForgotPassword;