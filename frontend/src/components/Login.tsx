import React, { useState, useEffect } from "react";
import { Mail, LockKeyhole, User } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { asset } from "../assets/assets";
import { authService } from "../services/api";

function isStrongPassword(password: string): boolean {
  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)
  );
}

// Type definitions
interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
}

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isSignUpMode, setIsSignUpMode] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  // Login form state
  const [loginData, setLoginData] = useState<LoginData>({
    email: "",
    password: "",
  });

  // Register form state
  const [registerData, setRegisterData] = useState<RegisterData>({
    username: "",
    email: "",
    password: "",
  });

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        if (user.access_token === token) {
          navigate("/dashboard");
        } else {
          // Clear invalid data
          localStorage.removeItem("token");
          localStorage.removeItem("user");
        }
      } catch (error) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    }
  }, [navigate]);

  const handleSignUpClick = (): void => {
    setIsSignUpMode(true);
    setError("");
  };

  const handleSignInClick = (): void => {
    setIsSignUpMode(false);
    setError("");
  };

  const handleLoginSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setError("");
    try {
      const response = await authService.login(
        loginData.email,
        loginData.password
      );
      // Store user data with access_token to match ProtectedRoute expectations
      const userData = {
        access_token: response.access_token,
        email: loginData.email,
        // Add any other user data you get from the API response
      };
      localStorage.setItem("user", JSON.stringify(userData));
      // Navigate to dashboard after successful login
      navigate("/dashboard", { replace: true });
      console.log("Login successful");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Login failed. Please try again.";
      setError(errorMessage);
    }
  };

  function isValidEmail(email: string): boolean {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function extractErrorMessage(error: any): string {
    if (error?.response?.data?.detail) {
      const detail = error.response.data.detail;
      if (Array.isArray(detail)) {
        // Join all error messages
        return detail.map((d: any) => d.msg || JSON.stringify(d)).join(" ");
      }
      if (typeof detail === "string") {
        return detail;
      }
      if (typeof detail === "object" && detail.msg) {
        return detail.msg;
      }
      return JSON.stringify(detail);
    }
    if (error?.message) return error.message;
    return "Registration failed. Please try again.";
  }

  const handleRegisterSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ): Promise<void> => {
    e.preventDefault();
    setError("");
    if (!isValidEmail(registerData.email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!isStrongPassword(registerData.password)) {
      setError(
        "Password must be at least 8 characters long and contain uppercase, lowercase, number, and special character."
      );
      return;
    }
    try {
      await authService.register(
        registerData.username,
        registerData.email,
        registerData.password
      );
      setIsSignUpMode(false);
      setLoginData({ ...loginData, email: registerData.email });
      setError("Registration successful! Please login.");
      setRegisterData({
        username: "",
        email: "",
        password: "",
      });
      console.log("Registration successful");
    } catch (err: any) {
      setError(extractErrorMessage(err));
    }
  };

  return (
    <div
      className={`relative w-full min-h-screen overflow-hidden bg-white transition-all duration-1000 ${
        isSignUpMode ? "sign-up-mode" : ""
      }`}
    >
      {/* Background gradients */}
      <div
        className="absolute inset-0 pointer-events-auto z-[1]"
        style={
          {
            // background: `radial-gradient(circle at 20% 80%, rgba(107, 70, 193, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)`
          }
        }
      />

      {/* Animated background circle */}
      <div
        className={`absolute w-[2000px] h-[2000px] -top-[10%] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 transition-all duration-700 ease-in-out z-[6] ${
          isSignUpMode
            ? "right-[52%] translate-x-full -translate-y-1/2"
            : "right-1/2 -translate-y-1/2"
        }`}
        style={
          {
            // backgroundImage: 'linear-gradient(-45deg, #6B46C1 0%, #06B6D4 100%)'
          }
        }
      />

      {/* Forms Container */}
      <div className="absolute w-full h-full top-0 left-0">
        <div
          className={`absolute top-1/2 -translate-y-1/2 w-1/2 transition-all duration-200 delay-1000 ease-in-out grid grid-cols-1 z-[5] ${
            isSignUpMode
              ? "left-1/4 -translate-x-1/2"
              : "left-3/4 -translate-x-1/2"
          }`}
        >
          {/* Sign In Form */}
          <form
            onSubmit={handleLoginSubmit}
            className={`flex items-center justify-center flex-col px-20 transition-all duration-200 delay-700 overflow-hidden col-start-1 col-end-2 row-start-1 row-end-2 ${
              isSignUpMode ? "opacity-0 z-[1]" : "z-[2]"
            }`}
          >
            <h2
              className="text-4xl text-gray-700 mb-2.5 font-space-grotesk"
              style={{ textShadow: "0 0 10px rgba(107, 70, 193, 0.3)" }}
            >
              Sign in
            </h2>

            {error && (
              <div className="text-red-500 bg-red-500/10 px-2.5 py-2.5 rounded-md mb-5 text-center text-sm">
                {error}
              </div>
            )}

            <div className="max-w-[380px] w-full bg-white/95 my-2.5 h-[55px] rounded-[55px] grid grid-cols-[15%_85%] px-2 relative backdrop-blur-[10px] border border-purple-600/20">
              <span className="flex items-center justify-center text-gray-400 transition-all duration-500 text-lg">
                <Mail size={25} />
              </span>
              <input
                type="email"
                placeholder="Email"
                value={loginData.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
                required
                className="bg-transparent outline-none border-none leading-none font-semibold text-lg text-gray-800 placeholder-gray-400"
              />
            </div>

            <div className="max-w-[380px] w-full bg-white/95 my-2.5 h-[55px] rounded-[55px] grid grid-cols-[15%_85%] px-2 relative backdrop-blur-[10px] border border-purple-600/20">
              <span className="flex items-center justify-center text-gray-400 transition-all duration-500 text-lg">
                <LockKeyhole size={25} />
              </span>
              <input
                type="password"
                placeholder="Password"
                value={loginData.password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setLoginData({ ...loginData, password: e.target.value })
                }
                required
                className="bg-transparent outline-none border-none leading-none font-semibold text-lg text-gray-800 placeholder-gray-400"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm">
                <Link
                  to="/forgot-password"
                  className="font-medium text-indigo-600 hover:underline"
                >
                  Forgot your password?
                </Link>
              </div>
            </div>

            <button
              type="submit"
              className="w-[150px] bg-purple-600 border-none outline-none h-[49px] rounded-[49px] uppercase font-semibold my-2.5 cursor-pointer transition-all duration-500 bg-gradient-to-r from-[#6B46C1] to-[#8B5CF6] text-white hover:from-[#5B21B6] hover:to-[#7C3AED] hover:shadow-lg hover:scale-105 transform"
            >
              Login
            </button>
          </form>

          {/* Sign Up Form */}
          <form
            onSubmit={handleRegisterSubmit}
            className={`flex items-center justify-center flex-col px-20 transition-all duration-200 delay-700 overflow-hidden col-start-1 col-end-2 row-start-1 row-end-2 ${
              isSignUpMode ? "opacity-100 z-[2]" : "opacity-0 z-[1]"
            }`}
          >
            <h2
              className="text-4xl text-gray-700 mb-2.5 font-space-grotesk"
              style={{ textShadow: "0 0 10px rgba(107, 70, 193, 0.3)" }}
            >
              Sign up
            </h2>

            {error && (
              <div className="text-red-500 bg-red-500/10 px-2.5 py-2.5 rounded-md mb-5 text-center text-sm">
                {error}
              </div>
            )}

            <div className="max-w-[380px] w-full bg-white/95 my-2.5 h-[55px] rounded-[55px] grid grid-cols-[15%_85%] px-2 relative backdrop-blur-[10px] border border-purple-600/20">
              <span className="flex items-center justify-center text-gray-400 transition-all duration-500 text-lg">
                <User size={25} />
              </span>
              <input
                type="text"
                placeholder="Username"
                value={registerData.username}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setRegisterData({ ...registerData, username: e.target.value })
                }
                required
                className="bg-transparent outline-none border-none leading-none font-semibold text-lg text-gray-800 placeholder-gray-400"
              />
            </div>

            <div className="max-w-[380px] w-full bg-white/95 my-2.5 h-[55px] rounded-[55px] grid grid-cols-[15%_85%] px-2 relative backdrop-blur-[10px] border border-purple-600/20">
              <span className="flex items-center justify-center text-gray-400 transition-all duration-500 text-lg">
                <Mail size={25} />
              </span>
              <input
                type="email"
                placeholder="Email"
                value={registerData.email}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setRegisterData({ ...registerData, email: e.target.value })
                }
                required
                className="bg-transparent outline-none border-none leading-none font-semibold text-lg text-gray-800 placeholder-gray-400"
              />
            </div>

            <div className="max-w-[380px] w-full bg-white/95 my-2.5 h-[55px] rounded-[55px] grid grid-cols-[15%_85%] px-2 relative backdrop-blur-[10px] border border-purple-600/20">
              <span className="flex items-center justify-center text-gray-400 transition-all duration-500 text-lg">
                <LockKeyhole size={25} />
              </span>
              <input
                type="password"
                placeholder="Password"
                value={registerData.password}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setRegisterData({ ...registerData, password: e.target.value })
                }
                required
                className="bg-transparent outline-none border-none leading-none font-semibold text-lg text-gray-800 placeholder-gray-400"
              />
            </div>

            <button
              type="submit"
              className="w-[150px] bg-purple-600 border-none outline-none h-[49px] rounded-[49px] uppercase font-semibold my-2.5 cursor-pointer transition-all duration-500 bg-gradient-to-r from-[#6B46C1] to-[#8B5CF6] text-white hover:from-[#5B21B6] hover:to-[#7C3AED] hover:shadow-lg hover:scale-105 transform"
            >
              Sign up
            </button>
          </form>
        </div>
      </div>

      {/* Panels Container */}
      <div className="absolute h-full w-full top-0 left-0 grid grid-cols-2">
        {/* Left Panel */}
        <div
          className={`flex flex-col items-end justify-around text-center z-[6] py-12 px-[12%] pr-[17%] transition-all duration-1000 ${
            isSignUpMode
              ? "pointer-events-none items-center"
              : "pointer-events-auto"
          }`}
        >
          <div
            className={`text-white transition-transform duration-900 delay-600 ease-in-out self-center ${
              isSignUpMode ? "-translate-x-[800px]" : "translate-x-0"
            }`}
          >
            <h3 className="font-semibold leading-none text-2xl mb-0">
              New here?
            </h3>
            <p className="text-sm pt-1 pb-1 mb-3">
              It only takes a minute to get quantum-safe.
            </p>
            <button
              onClick={handleSignUpClick}
              className="m-0 bg-cyan-500 w-[130px] h-[41px] font-semibold text-sm text-white rounded-[20px] cursor-pointer transition-all duration-300 hover:bg-cyan-600"
            >
              Sign up
            </button>
          </div>

          <div
            className={`w-full transition-transform duration-1100 delay-400 ease-in-out ${
              isSignUpMode ? "-translate-x-[800px]" : "translate-x-0"
            }`}
          >
            <img
              src={asset.log2}
              className="w-full pt-6 transition-transform duration-1100 delay-400 ease-in-out"
              alt="Login"
            />
          </div>
        </div>

        {/* Right Panel */}
        <div
          className={`flex flex-col items-center justify-center text-center z-[6] py-12 px-[17%] pl-[12%] transition-all duration-1000 ${
            isSignUpMode
              ? "pointer-events-auto items-center"
              : "pointer-events-none"
          }`}
        >
          <div
            className={`text-white transition-transform duration-900 delay-600 ease-in-out self-center ${
              isSignUpMode ? "translate-x-0 ml-0" : "translate-x-[800px]"
            }`}
          >
            <h3 className="font-semibold leading-none text-2xl mb-0">
              One of us.
            </h3>
            <p className="text-sm pt-1 pb-1 mb-3">
              Your secure world is just a click away.
            </p>
            <button
              onClick={handleSignInClick}
              className="m-0 bg-cyan-500 w-[130px] h-[41px] font-semibold text-sm text-white rounded-[20px] cursor-pointer transition-all duration-300 hover:bg-cyan-600"
            >
              Login
            </button>
          </div>

          <div
            className={`w-full transition-transform duration-1100 delay-400 ease-in-out ${
              isSignUpMode
                ? "translate-x-0 ml-0"
                : "translate-x-[800px] -ml-[200px]"
            }`}
          >
            <img
              src={asset.regi2}
              className="max-w-xl mt-5 transition-transform duration-1100 delay-400 ease-in-out"
              alt="Register"
            />
          </div>
        </div>
      </div>

      {/* Mobile Responsive Styles */}
      <style>{`
        .font-space-grotesk {
          font-family: 'Space Grotesk', sans-serif;
        }

        @media (max-width: 870px) {
          .container {
            min-height: 800px;
            height: 100vh;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
