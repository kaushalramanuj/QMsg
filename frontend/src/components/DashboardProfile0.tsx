import React, { useState, ChangeEvent } from "react";
import { userService } from "../services/api"; // <-- Make sure this import exists!

interface DashboardProfileProps {
  user: {
    email: string;
    username: string;
    profile_photo?: string;
  };
  onSave: (newUsername: string, newPhoto: string) => void;
  onClose: () => void;
}

const BACKEND_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
const DEFAULT_AVATAR = `${BACKEND_URL}/static/profile_photos/default-avatar.png`;

function getProfilePhotoUrl(user: { profile_photo?: string }) {
  if (user.profile_photo) {
    if (user.profile_photo.startsWith("/static/")) {
      return `${BACKEND_URL}${user.profile_photo}`;
    }
    return `${BACKEND_URL}/static/profile_photos/${user.profile_photo}`;
  }
  return DEFAULT_AVATAR;
}

const DashboardProfile: React.FC<DashboardProfileProps> = ({
  user,
  onSave,
  onClose,
}) => {
  const [editUsername, setEditUsername] = useState(user.username);
  const [selectedPhoto, setSelectedPhoto] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | undefined>(
    user.profile_photo ? getProfilePhotoUrl(user) : undefined
  );
  const [loading, setLoading] = useState(false);

  const handleUsernameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditUsername(e.target.value);
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedPhoto(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    setLoading(true);
    let profile_photo = user.profile_photo;
    try {
      if (selectedPhoto) {
        const data = await userService.uploadProfilePhoto(selectedPhoto);
        profile_photo = data.profile_photo;
      }
      // Optionally, call API to update username here
      // await userService.updateUsername(editUsername);

      onSave(editUsername, profile_photo);
      onClose();
    } catch (err) {
      alert("Failed to update profile photo.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditUsername(user.username);
    setSelectedPhoto(null);
    setPreviewUrl(user.profile_photo ? getProfilePhotoUrl(user) : undefined);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-sm">
        <h2 className="text-xl font-bold mb-4 text-center">User Profile</h2>
        <div className="flex flex-col items-center mb-4">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 mb-2">
            <img
                src={
                  previewUrl
                    ? previewUrl
                    : user.profile_photo
                    ? getProfilePhotoUrl(user)
                    : DEFAULT_AVATAR
                }
                alt="Profile"
                className="w-full h-full object-cover"
              />
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="mb-2"
            disabled={loading}
          />
        </div>
        <div className="mb-3">
          <label className="block text-gray-700 text-sm font-semibold mb-1">
            Email
          </label>
          <input
            type="email"
            value={user.email}
            readOnly
            className="w-full px-3 py-2 border rounded bg-gray-100 text-gray-600 cursor-not-allowed"
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-semibold mb-1">
            Username
          </label>
          <input
            type="text"
            value={editUsername}
            onChange={handleUsernameChange}
            className="w-full px-3 py-2 border rounded"
            disabled={loading}
          />
        </div>
        <div className="flex justify-end space-x-2">
          <button
            onClick={handleCancel}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardProfile;
