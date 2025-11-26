import { Users } from "lucide-react";
import React, { useState } from "react";

interface User {
  id: string;
  username: string;
  email: string;
  created_at: string;
  profile_photo?: string;
}

interface UserListProps {
  users: User[];
  selectedUser: User | null;
  onSelectUser: (user: User) => void;
  search: string;
  onSearchChange: (value: string) => void;
}

const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Set the path to your provided default avatar image
const DEFAULT_AVATAR = `${BACKEND_URL}/static/profile_photos/default-avatar.png`;

function getProfilePhotoUrl(user: User) {
  if (user.profile_photo) {
    if (user.profile_photo.startsWith("/static/")) {
      return `${BACKEND_URL}${user.profile_photo}`;
    }
    return `${BACKEND_URL}/static/profile_photos/${user.profile_photo}`;
  }
  return DEFAULT_AVATAR;
}

const UserList = ({
  users,
  selectedUser,
  onSelectUser,
  search,
  onSearchChange,
}: UserListProps) => {
  // Track which users have errored images
  const [errored, setErrored] = useState<{ [id: string]: boolean }>({});

  // Filter users by search
  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center space-x-2 mb-2">
          <Users className="w-5 h-5 text-gray-400" />
          <h2 className="text-lg font-semibold text-white">Users</h2>
        </div>
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full p-2 rounded bg-white/10 text-white mb-2 outline-none"
        />
        <p className="text-sm text-gray-400">
          {filteredUsers.length} users available
        </p>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1 p-2">
          {filteredUsers.map((user) => {
            const showDefault = errored[user.id] || !user.profile_photo;
            return (
              <button
                key={user.id}
                onClick={() => onSelectUser(user)}
                className={`w-full p-3 rounded-lg text-left transition-all hover:bg-white/10 ${
                  selectedUser?.id === user.id
                    ? "bg-white/15 ring-1 ring-cyan-400"
                    : ""
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={
                        showDefault ? DEFAULT_AVATAR : getProfilePhotoUrl(user)
                      }
                      alt={user.username}
                      className="w-10 h-10 rounded-full object-cover border-2 border-cyan-400 bg-white"
                      onError={() =>
                        setErrored((e) => ({ ...e, [user.id]: true }))
                      }
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-medium truncate">
                      {user.username}
                    </p>
                    <p className="text-sm text-gray-400 truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default UserList;
