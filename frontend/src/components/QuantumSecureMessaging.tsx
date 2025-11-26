import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Send,
  MessageCircle,
  User,
  Clock,
  Shield,
  ArrowLeft,
  AlertTriangle,
} from "lucide-react";
import { useSearchParams, useNavigate } from "react-router-dom";

// Import your API services - Updated path
import { userService, messageService, authService } from "../services/api";

// Types
interface User {
  id: string;
  username: string;
  email: string;
  created_at: string;
}

interface Message {
  id: string;
  sender_id: string;
  recipient_id: string;
  subject: string;
  decrypted_content: string; // Now comes pre-decrypted from backend
  created_at: string;
  read_at?: string;
  is_deleted: boolean;
  sender_username?: string;
  decryption_failed?: boolean; // Flag for failed decryption
}

interface ChatUser {
  id: string;
  username: string;
  email: string;
}

const QuantumSecureMessaging = () => {
  const [searchParams] = useSearchParams();
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [view, setView] = useState<"search" | "chat">("search");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<User[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [failedDecryptions, setFailedDecryptions] = useState<number>(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const MAX_LENGTH = 2000;
  const navigate = useNavigate();

  // Load current user profile on component mount
  useEffect(() => {
    loadCurrentUser();
  }, []);

  // Check for user parameter in URL and load user data
  useEffect(() => {
    const userId = searchParams.get("user");
    if (userId) {
      loadUserAndStartChat(userId);
    }
  }, [searchParams]);

  // Search users with debouncing
  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      setIsSearching(true);
      const timer = setTimeout(async () => {
        try {
          const results = await userService.searchUsers(searchQuery);
          setSearchResults(results);
          setError(null);
        } catch (error: any) {
          console.error("Error searching users:", error);
          setError("Failed to search users. Please try again.");
          setSearchResults([]);
        } finally {
          setIsSearching(false);
        }
      }, 300);

      return () => clearTimeout(timer);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Load messages when user is selected
  useEffect(() => {
    if (selectedUser) {
      loadMessages();
    }
  }, [selectedUser]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadCurrentUser = async () => {
    try {
      const user = await userService.getProfile();
      setCurrentUser(user);
    } catch (error: any) {
      console.error("Error loading current user:", error);
      setError("Failed to load user profile.");
    }
  };

  const loadUserAndStartChat = async (userId: string) => {
    try {
      // Get all users and find the one with matching ID
      const response = await userService.getUsers();
      const users = response.users || [];
      const user = users.find((u) => u.id === userId);

      if (user) {
        setSelectedUser({
          id: user.id,
          username: user.username,
          email: user.email,
        });
        setView("chat");
        setError(null);
      } else {
        setError("User not found");
      }
    } catch (error: any) {
      console.error("Error loading user:", error);
      setError("Failed to load user data");
    }
  };

  const loadMessages = async () => {
    if (!selectedUser) return;

    setIsLoadingMessages(true);
    setError(null);
    setFailedDecryptions(0);

    try {
      console.log("Loading messages for user:", selectedUser.id); // Debug log

      // Messages now come back pre-decrypted from the backend
      const response = await messageService.getConversation(selectedUser.id);

      console.log("Backend response:", response); // Debug log to see what we get

      if (response.success) {
        const conversationMessages = response.messages;

        console.log("Messages from backend:", conversationMessages); // Debug log

        // Check if conversationMessages exists and is an array
        if (!conversationMessages) {
          console.warn("No messages received from backend");
          setMessages([]);
          return;
        }

        if (!Array.isArray(conversationMessages)) {
          console.error(
            "Expected messages to be an array, got:",
            typeof conversationMessages,
            conversationMessages
          );
          setError("Invalid response format from server");
          setMessages([]);
          return;
        }

        // Count failed decryptions
        const failedCount = conversationMessages.filter(
          (msg: Message) => msg.decryption_failed
        ).length;
        setFailedDecryptions(failedCount);

        setMessages(conversationMessages);
        console.log(
          `Loaded ${conversationMessages.length} messages, ${failedCount} failed decryptions`
        );
      } else {
        throw new Error(response.error || "Failed to load messages");
      }
    } catch (error: any) {
      console.error("Error loading messages:", error);
      setError("Failed to load messages. Please try again.");
      setMessages([]); // Ensure messages is always an array
    } finally {
      setIsLoadingMessages(false);
    }
  };

  const startChat = (user: User) => {
    setSelectedUser({
      id: user.id,
      username: user.username,
      email: user.email,
    });
    setView("chat");
    setError(null);
  };

  const sendMessage = async (e?: React.FormEvent | React.KeyboardEvent) => {
    e?.preventDefault();
    if (!newMessage.trim() || !selectedUser || isSending || !currentUser)
      return;
    if (newMessage.length > MAX_LENGTH) {
      setError(`Message exceeds the ${MAX_LENGTH} character limit.`);
      return;
    }
    setIsSending(true);
    setError(null);

    try {
      const response = await messageService.sendMessage(
        selectedUser.id,
        "Chat Message",
        newMessage
      );

      if (response.success) {
        // The backend should return the sent message with decrypted content
        const sentMessage: Message = {
          ...response.message,
          decrypted_content: newMessage, // We know the content since we just sent it
          sender_username: currentUser.username,
        };

        setMessages((prev) => [...prev, sentMessage]);
        setNewMessage("");
      } else {
        throw new Error(response.error || "Failed to send message");
      }
    } catch (error: any) {
      console.error("Error sending message:", error);
      setError("Failed to send message. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(e);
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true, // This will show AM/PM
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString();
    }
  };

  // Error display component
  const ErrorMessage = ({ message }: { message: string }) => (
    <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-3 rounded-lg mb-4 flex items-center">
      <AlertTriangle className="w-4 h-4 mr-2 flex-shrink-0" />
      <span>{message}</span>
    </div>
  );

  // Success indicator component
  const SecurityStatus = () => (
    <div className="flex items-center space-x-4">
      <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-medium flex items-center">
        <Shield className="w-3 h-3 mr-1" />
        Kyber-512 Encrypted
      </div>
      {failedDecryptions > 0 && (
        <div className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-xs font-medium flex items-center">
          <AlertTriangle className="w-3 h-3 mr-1" />
          {failedDecryptions} decryption errors
        </div>
      )}
    </div>
  );

  if (view === "search") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        {/* Top left back button */}
        <div className="container mx-auto px-4 pt-6 flex">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-gray-400 hover:text-white transition-colors flex items-center hover:bg-white/10 rounded-lg px-2 py-1"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Dashboard
          </button>
        </div>
        {/* Main content centered */}
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-cyan-400 mr-2" />
                <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Quantum Secure Messaging
                </h1>
              </div>
              <p className="text-gray-300">
                Welcome,{" "}
                <span className="text-cyan-400 font-semibold">
                  {currentUser?.username || "User"}
                </span>
                ! Start a post-quantum encrypted conversation
              </p>
              <div className="mt-2 text-xs text-gray-500">
                Protected by Kyber-512 Key Encapsulation + AES-256-GCM
              </div>
            </div>

            {/* Error Message */}
            {error && <ErrorMessage message={error} />}

            {/* Search Box */}
            <div className="relative mb-6">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search users by username or email..."
                className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all"
              />
            </div>

            {/* Search Results */}
            <div className="space-y-3">
              {isSearching && (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400 mx-auto"></div>
                  <p className="text-gray-400 mt-2">Searching users...</p>
                </div>
              )}

              {searchResults.map((user) => (
                <div
                  key={user.id}
                  onClick={() => startChat(user)}
                  className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-4 hover:bg-white/10 cursor-pointer transition-all group hover:scale-[1.02]"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold">
                        {user.username.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">
                        {user.username}
                      </h3>
                      <p className="text-gray-400 text-sm">{user.email}</p>
                      <p className="text-gray-500 text-xs">
                        Joined {new Date(user.created_at).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-gray-400 group-hover:text-cyan-400 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              ))}

              {searchQuery && !isSearching && searchResults.length === 0 && (
                <div className="text-center py-8">
                  <User className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">
                    No users found matching "{searchQuery}"
                  </p>
                </div>
              )}

              {!searchQuery && (
                <div className="text-center py-12">
                  <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">
                    Enter a username or email to search for users
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col">
      {/* Chat Header */}
      <div className="bg-white/5 backdrop-blur-lg border-b border-white/10 p-4">
        <div className="container mx-auto flex items-center space-x-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-gray-400 hover:text-white transition-colors flex items-center hover:bg-white/10 rounded-lg px-2 py-1"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to Dashboard
          </button>
          <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              {selectedUser?.username.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white">
              {selectedUser?.username}
            </h3>
            <p className="text-sm text-gray-400">{selectedUser?.email}</p>
          </div>
          <SecurityStatus />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="container mx-auto px-4 pt-4">
          <ErrorMessage message={error} />
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6">
          {isLoadingMessages ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-400 mx-auto"></div>
              <p className="text-gray-400 mt-2">
                Loading encrypted messages...
              </p>
            </div>
          ) : (
            <div className="space-y-4 max-w-4xl mx-auto">
              {messages.map((message, index) => {
                const isFromCurrentUser = message.sender_id === currentUser?.id;
                const showDate =
                  index === 0 ||
                  formatDate(message.created_at) !==
                    formatDate(messages[index - 1].created_at);
                const hasDecryptionError = message.decryption_failed;

                return (
                  <div key={message.id}>
                    {showDate && (
                      <div className="text-center my-4">
                        <span className="bg-white/10 text-gray-400 px-3 py-1 rounded-full text-xs">
                          {formatDate(message.created_at)}
                        </span>
                      </div>
                    )}
                    <div
                      className={`flex ${
                        isFromCurrentUser ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                          isFromCurrentUser
                            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                            : "bg-white/10 text-white border border-white/20"
                        } ${
                          hasDecryptionError
                            ? "border-red-500/50 bg-red-500/10"
                            : ""
                        }`}
                      >
                        <p
                          className={`text-sm leading-relaxed ${
                            hasDecryptionError ? "text-red-300 italic" : ""
                          }`}
                        >
                          {message.decrypted_content}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <p
                            className={`text-xs ${
                              isFromCurrentUser
                                ? "text-cyan-100"
                                : "text-gray-400"
                            }`}
                          >
                            {formatTime(message.created_at)}
                          </p>
                          <div className="flex items-center space-x-2">
                            {message.read_at && isFromCurrentUser && (
                              <div className="flex items-center text-cyan-100 text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                Read
                              </div>
                            )}
                            {hasDecryptionError && (
                              <div className="flex items-center text-red-400 text-xs">
                                <AlertTriangle className="w-3 h-3 mr-1" />
                                Failed
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {messages.length === 0 && !isLoadingMessages && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageCircle className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-gray-400 mb-2">No messages yet</p>
                  <p className="text-gray-500 text-sm">
                    Start a quantum-secure conversation!
                  </p>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>
      </div>

      {/* Message Input */}
      <div className="bg-white/5 backdrop-blur-lg border-t border-white/10 p-2">
        <div className="container mx-auto max-w-4xl">
          <div className="flex space-x-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your quantum-safe message..."
              disabled={isSending}
              maxLength={MAX_LENGTH}
              className="flex-1 bg-white/5 border border-white/20 rounded-full px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all disabled:opacity-50"
            />
            <button
              onClick={sendMessage}
              disabled={
                !newMessage.trim() ||
                isSending ||
                newMessage.length > MAX_LENGTH
              }
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-2 rounded-full hover:from-cyan-600 hover:to-blue-700 transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
            >
              {isSending ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
          <div className="flex justify-end mt-1">
            <span
              className="text-xs"
              style={{ color: newMessage.length > MAX_LENGTH ? "red" : "gray" }}
            >
              {newMessage.length} / {MAX_LENGTH}
            </span>
          </div>
          <div className="mt-1 text-center">
            <span className="text-xs text-gray-500 flex items-center justify-center">
              <Shield className="w-3 h-3 mr-1" />
              Messages encrypted with post-quantum cryptography
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuantumSecureMessaging;
