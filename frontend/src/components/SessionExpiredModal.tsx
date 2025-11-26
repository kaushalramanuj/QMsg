import React from "react";

interface Props {
  onClose: () => void;
}

const SessionExpiredModal: React.FC<Props> = ({ onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white rounded-lg p-8 shadow-lg text-center max-w-sm w-full">
      <h2 className="text-xl font-bold mb-4 text-red-600">Session Expired</h2>
      <p className="mb-6 text-gray-700">
        Your session has expired. Please log in again to continue.
      </p>
      <button
        onClick={onClose}
        className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition"
      >
        Go to Login
      </button>
    </div>
  </div>
);

export default SessionExpiredModal;