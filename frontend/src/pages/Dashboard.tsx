import { asset } from "../assets/assets";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserList from "../components/UserList";
import ChatWindow from "../components/ChatWindow";
import Settings from "../components/Settings";
import NewContact from "../components/NewContact";
import DashboardProfile from "../components/DashboardProfile";
import { LogOut, Settings as SettingsIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authService, userService } from "../services/api";

interface User {
  id: string;
  username: string;
  email: string;
  created_at: string;
}

const Dashboard = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showNewContact, setShowNewContact] = useState(false);
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);
  const [search, setSearch] = useState(""); // Add this line

  // Helper function (reuse from DashboardProfile)
  const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

  const DEFAULT_AVATAR = `${BACKEND_URL}/static/profile_photos/default-avatar.png`;

  function getProfilePhotoUrl(user) {
    if (user?.profile_photo) {
      if (user.profile_photo.startsWith("/static/")) {
        return `${BACKEND_URL}${user.profile_photo}`;
      }
      return `${BACKEND_URL}/static/profile_photos/${user.profile_photo}`;
    }
    return DEFAULT_AVATAR;
  }

  // Fetch users from API
  useEffect(() => {
    userService.getProfile().then(setCurrentUser);
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await userService.getUsers();
        setUsers(response.users || []);
        setError(null);
      } catch (err: any) {
        console.error("Error fetching users:", err);
        setError(err.message || "Failed to load users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleUserSelect = (user: User) => {
    setSelectedUser(user);
    // Navigate to messages page with the selected user
    navigate(`/messages?user=${user.id}`);
  };

  const handleLogout = () => {
    try {
      authService.logout();
      navigate("/login");
      console.log("Logged out successfully");
    } catch (error) {
      console.error("Error during logout:", error);
      navigate("/login");
    }
  };

  // Navigate to quantum messaging
  const handleGoToMessaging = () => {
    navigate("/messages");
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex">
      {/* Sidebar */}
      <div className="w-80 bg-white/5 backdrop-blur-lg border-r border-white/10 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-1 rounded-lg">
                <img
                  src={asset.quantum_logo}
                  alt=""
                  className="w-12 h-12 text-white"
                />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Q-Safe</h1>
                <p className="text-xs text-gray-400">Messaging</p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              {currentUser && (
                <button
                  onClick={() => setShowProfile(true)}
                  className="focus:outline-none"
                  title="Profile"
                >
                  <img
                    src={getProfilePhotoUrl(currentUser)}
                    alt="Profile"
                    className="w-9 h-9 rounded-full border-2 border-cyan-400 object-cover hover:opacity-80 transition"
                  />
                </button>
              )}
              <Button
                onClick={() => setShowSettings(true)}
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-white hover:bg-white/10"
                title="Settings"
              >
                <SettingsIcon className="w-5 h-5" />
              </Button>
              <Button
                onClick={handleLogout}
                variant="ghost"
                size="icon"
                className="text-gray-400 hover:text-white hover:bg-white/10"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* User List */}
        <div className="flex-1 overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-white">Loading users...</div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-red-400 text-center p-4">
                <div>Error loading users</div>
                <div className="text-sm">{error}</div>
              </div>
            </div>
          ) : (
            <UserList
              users={users}
              selectedUser={selectedUser}
              onSelectUser={handleUserSelect}
              search={search} // Pass search value
              onSearchChange={setSearch} // Pass handler
            />
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedUser ? (
          <ChatWindow user={selectedUser} />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <div className="bg-white p-3 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <img src={asset.quantum_logo} alt="" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome to Q-Safe
              </h2>
              <p className="text-gray-400 mb-6">
                Select a user to start a quantum-safe conversation
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showSettings && <Settings onClose={() => setShowSettings(false)} />}
      {showNewContact && (
        <NewContact
          onClose={() => setShowNewContact(false)}
          onAddContact={() => {}} // This will be handled differently since we're using real users
        />
      )}
      {showProfile && currentUser && (
        <DashboardProfile
          user={currentUser}
          onSave={(newUsername, newProfilePhoto) => {
            setCurrentUser((u: any) => ({
              ...u,
              username: newUsername,
              profile_photo: newProfilePhoto,
            }));
          }}
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
