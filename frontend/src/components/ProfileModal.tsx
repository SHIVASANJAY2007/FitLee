import React, { useState } from 'react';
import { X, User, Mail, Phone, MapPin, Calendar, Edit2, Save, Camera, Dumbbell, Target, Trophy } from 'lucide-react';

interface UserData {
  id: string;
  username: string;
  email: string;
  phone: string;
  location: string;
  joinDate: string;
  membershipType: string;
  workoutPreference: string;
  fitnessGoal: string;
  avatar?: string;
}

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userData: UserData;
  onSave: (data: UserData) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  userData,
  onSave
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<UserData>(userData);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave(editData);
    setIsEditing(false);
  };

  const handleInputChange = (field: keyof UserData, value: string) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800 border border-cyan-500/30">
        
        {/* Header Section */}
        <div className="relative p-8 pb-6 border-b border-gray-700/50">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg bg-gray-700/50 hover:bg-red-500/20 transition-colors text-gray-300 hover:text-red-400"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center text-3xl font-bold text-white shadow-xl">
                {userData.avatar ? (
                  <img src={userData.avatar} alt="Profile" className="w-full h-full rounded-full object-cover" />
                ) : (
                  userData.username.charAt(0).toUpperCase()
                )}
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg transition-transform hover:scale-110">
                <Camera className="w-4 h-4 text-white" />
              </button>
            </div>
            
            <div className="text-center sm:text-left">
              <h1 className="text-3xl font-bold text-white mb-2">
                {userData.username}
              </h1>
              <p className="text-lg text-cyan-400 font-semibold mb-1">
                {userData.membershipType} Member
              </p>
              <p className="text-gray-400">
                Member since {new Date(userData.joinDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
              </p>
            </div>

            <div className="flex items-center space-x-3 ml-auto">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 ${
                  isEditing 
                    ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30' 
                    : 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:from-cyan-400 hover:to-purple-500 shadow-lg'
                }`}
              >
                <Edit2 className="w-4 h-4" />
                <span>{isEditing ? 'Cancel' : 'Edit Profile'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="p-8 pb-6">
          <h2 className="text-xl font-semibold mb-4 text-white">Fitness Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="p-6 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-center">
              <Dumbbell className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-cyan-400">127</div>
              <div className="text-sm text-gray-300">Total Workouts</div>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-red-500/20 to-pink-600/20 border border-red-500/30 text-center">
              <Target className="w-8 h-8 text-red-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-red-400">85kg</div>
              <div className="text-sm text-gray-300">Max Deadlift</div>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/30 text-center">
              <Trophy className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-400">24</div>
              <div className="text-sm text-gray-300">Day Streak</div>
            </div>
            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-600/20 border border-purple-500/30 text-center">
              <Calendar className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-400">42</div>
              <div className="text-sm text-gray-300">Active Days</div>
            </div>
          </div>

          {/* Profile Information Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Personal Information */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-cyan-500/20 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-6 text-cyan-400 flex items-center">
                <User className="w-5 h-5 mr-2" />
                Personal Information
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                  ) : (
                    <div className="p-3 rounded-lg bg-gray-700/50 text-white flex items-center">
                      <Mail className="w-4 h-4 mr-3 text-cyan-400" />
                      {userData.email}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                  {isEditing ? (
                    <input
                      type="tel"
                      value={editData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                  ) : (
                    <div className="p-3 rounded-lg bg-gray-700/50 text-white flex items-center">
                      <Phone className="w-4 h-4 mr-3 text-cyan-400" />
                      {userData.phone}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editData.location}
                      onChange={(e) => handleInputChange('location', e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                    />
                  ) : (
                    <div className="p-3 rounded-lg bg-gray-700/50 text-white flex items-center">
                      <MapPin className="w-4 h-4 mr-3 text-cyan-400" />
                      {userData.location}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Fitness Preferences */}
            <div className="bg-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-6 text-purple-400 flex items-center">
                <Target className="w-5 h-5 mr-2" />
                Fitness Profile
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Membership Type</label>
                  <div className="p-3 rounded-lg bg-gray-700/50 text-white">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium">
                      {userData.membershipType}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Workout Preference</label>
                  {isEditing ? (
                    <select
                      value={editData.workoutPreference}
                      onChange={(e) => handleInputChange('workoutPreference', e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all"
                    >
                      <option value="Strength Training">Strength Training</option>
                      <option value="Cardio">Cardio</option>
                      <option value="HIIT">HIIT</option>
                      <option value="Yoga">Yoga</option>
                      <option value="Mixed">Mixed</option>
                      <option value="Powerlifting">Powerlifting</option>
                      <option value="Bodybuilding">Bodybuilding</option>
                    </select>
                  ) : (
                    <div className="p-3 rounded-lg bg-gray-700/50 text-white">
                      {userData.workoutPreference}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Fitness Goal</label>
                  {isEditing ? (
                    <select
                      value={editData.fitnessGoal}
                      onChange={(e) => handleInputChange('fitnessGoal', e.target.value)}
                      className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 text-white focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 transition-all"
                    >
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="Endurance">Endurance</option>
                      <option value="General Fitness">General Fitness</option>
                      <option value="Strength">Strength</option>
                      <option value="Body Recomposition">Body Recomposition</option>
                    </select>
                  ) : (
                    <div className="p-3 rounded-lg bg-gray-700/50 text-white">
                      {userData.fitnessGoal}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Join Date</label>
                  <div className="p-3 rounded-lg bg-gray-700/50 text-white flex items-center">
                    <Calendar className="w-4 h-4 mr-3 text-purple-400" />
                    {new Date(userData.joinDate).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Activity Chart Placeholder */}
          <div className="mt-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4 text-white">Weekly Activity Overview</h3>
            <div className="h-48 rounded-lg bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 border border-gray-700/30 flex items-center justify-center">
              <div className="text-center">
                <div className="text-5xl mb-4">📊</div>
                <p className="text-gray-300 text-lg">Weekly Progress Chart</p>
                <p className="text-gray-500 text-sm">Activity visualization will be displayed here</p>
              </div>
            </div>
          </div>

          {/* Save Button */}
          {isEditing && (
            <div className="flex space-x-4 mt-8">
              <button
                onClick={handleSave}
                className="flex-1 py-4 px-6 rounded-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 transition-all duration-300 shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2"
              >
                <Save className="w-5 h-5" />
                <span>Save Changes</span>
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setEditData(userData);
                }}
                className="flex-1 py-4 px-6 rounded-lg font-semibold text-gray-300 bg-gray-700 hover:bg-gray-600 transition-all duration-300 border border-gray-600"
              >
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-cyan-400/10 to-transparent rounded-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-purple-400/10 to-transparent rounded-2xl pointer-events-none"></div>
      </div>
    </div>
  );
};

export default ProfileModal;