
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { UserPlus, X, Search, Mail, User } from 'lucide-react';

interface NewContactProps {
  onClose: () => void;
  onAddContact: (contact: { name: string; email: string }) => void;
}

const NewContact = ({ onClose, onAddContact }: NewContactProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUser, setSelectedUser] = useState<{ id: string; name: string; email: string } | null>(null);

  // Mock search results - in real app, this would come from your backend
  const searchResults = [
    { id: '6', name: 'Frank Miller', email: 'frank@example.com' },
    { id: '7', name: 'Grace Lee', email: 'grace@example.com' },
    { id: '8', name: 'Henry Wilson', email: 'henry@example.com' },
    { id: '9', name: 'Ivy Chen', email: 'ivy@example.com' },
    { id: '10', name: 'Jack Thompson', email: 'jack@example.com' },
  ].filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddContact = () => {
    if (selectedUser) {
      onAddContact({
        name: selectedUser.name,
        email: selectedUser.email
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-green-400 to-emerald-500 p-2 rounded-lg">
              <UserPlus className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">Add New Contact</h2>
          </div>
          <Button
            onClick={onClose}
            variant="ghost"
            size="icon"
            className="text-gray-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Search Input */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent"
            />
          </div>

          {/* Search Results */}
          <div className="space-y-2 mb-6 max-h-60 overflow-y-auto">
            {searchQuery && searchResults.length > 0 ? (
              searchResults.map((user) => (
                <button
                  key={user.id}
                  onClick={() => setSelectedUser(user)}
                  className={`w-full p-3 rounded-lg text-left transition-all hover:bg-white/10 ${
                    selectedUser?.id === user.id ? 'bg-white/15 ring-1 ring-cyan-400' : 'bg-white/5'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <p className="text-white font-medium truncate">{user.name}</p>
                      </div>
                      <div className="flex items-center space-x-2 mt-1">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <p className="text-sm text-gray-400 truncate">{user.email}</p>
                      </div>
                    </div>
                  </div>
                </button>
              ))
            ) : searchQuery && searchResults.length === 0 ? (
              <div className="text-center py-8">
                <User className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                <p className="text-gray-400">No users found</p>
                <p className="text-gray-500 text-sm">Try a different search term</p>
              </div>
            ) : (
              <div className="text-center py-8">
                <Search className="w-12 h-12 text-gray-500 mx-auto mb-3" />
                <p className="text-gray-400">Start typing to search</p>
                <p className="text-gray-500 text-sm">Search for users by name or email</p>
              </div>
            )}
          </div>

          {/* Selected User Preview */}
          {selectedUser && (
            <div className="bg-white/5 border border-white/20 rounded-lg p-4 mb-6">
              <p className="text-sm text-gray-400 mb-2">Selected contact:</p>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold text-xs">
                    {selectedUser.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-white font-medium">{selectedUser.name}</p>
                  <p className="text-gray-400 text-sm">{selectedUser.email}</p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddContact}
              disabled={!selectedUser}
              className="flex-1"
            >
              Add Contact
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewContact;
