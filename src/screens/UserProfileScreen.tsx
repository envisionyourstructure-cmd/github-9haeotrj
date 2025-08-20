import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { UserProfile } from '../types';
import { generateUniqueUsername } from '../utils/usernameGenerator.ts';
import { getCurrentUser } from '../data/mockChatData.ts';

export const UserProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  
  // Get current user data (in real app, this would come from authentication)
  const [userProfile, setUserProfile] = useState<UserProfile>(getCurrentUser());
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    nickname: userProfile.nickname,
    email: userProfile.email,
    suburb: userProfile.suburb,
    introduction: userProfile.introduction
  });

  const handleSaveProfile = () => {
    // Validate introduction length
    if (editForm.introduction.length > 250) {
      alert('Introduction must be 250 characters or less');
      return;
    }

    // Update profile (in real app, this would save to database)
    setUserProfile({
      ...userProfile,
      ...editForm
    });
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleAddProfilePicture = () => {
    if (userProfile.profilePictures.length >= 5) {
      alert('You can only have up to 5 profile pictures');
      return;
    }
    
    // Mock adding a new profile picture
    const newPicture = `https://images.pexels.com/photos/${Math.floor(Math.random() * 1000000)}/pexels-photo-${Math.floor(Math.random() * 1000000)}.jpeg?auto=compress&cs=tinysrgb&w=400`;
    setUserProfile({
      ...userProfile,
      profilePictures: [...userProfile.profilePictures, newPicture]
    });
  };

  const handleRemoveProfilePicture = (index: number) => {
    const updatedPictures = userProfile.profilePictures.filter((_, i) => i !== index);
    setUserProfile({
      ...userProfile,
      profilePictures: updatedPictures
    });
  };

  const handleGenerateNewUsername = () => {
    const newUsername = generateUniqueUsername();
    setUserProfile({
      ...userProfile,
      username: newUsername
    });
    alert(`New username generated: ${newUsername}`);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: colors.background, paddingBottom: '80px' }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '16px',
        backgroundColor: colors.surface,
        borderBottom: `1px solid ${colors.grey.light}`
      }}>
        <button
          style={{
            background: 'none',
            border: 'none',
            fontSize: '24px',
            marginRight: '16px',
            cursor: 'pointer',
            color: colors.text.primary
          }}
          onClick={() => navigate('/')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
          User Profile
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Username Display */}
        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>👤</div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: colors.primary, margin: '0 0 8px 0' }}>
            #{userProfile.username}
          </h2>
          <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 16px 0' }}>
            Your anonymous Chvader username
          </p>
          <button
            onClick={handleGenerateNewUsername}
            style={{
              backgroundColor: colors.grey.medium,
              color: colors.text.white,
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '12px',
              cursor: 'pointer'
            }}
          >
            Generate New Username
          </button>
        </div>

        {/* Profile Pictures */}
        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
              Profile Pictures ({userProfile.profilePictures.length}/5)
            </h3>
            {userProfile.profilePictures.length < 5 && (
              <button
                onClick={handleAddProfilePicture}
                style={{
                  backgroundColor: colors.primary,
                  color: colors.text.white,
                  border: 'none',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}
              >
                + Add Photo
              </button>
            )}
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))', gap: '12px' }}>
            {userProfile.profilePictures.map((picture, index) => (
              <div key={index} style={{ position: 'relative' }}>
                <img
                  src={picture}
                  alt={`Profile ${index + 1}`}
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '8px',
                    objectFit: 'cover'
                  }}
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400';
                  }}
                />
                <button
                  onClick={() => handleRemoveProfilePicture(index)}
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-4px',
                    backgroundColor: '#EF4444',
                    color: colors.text.white,
                    border: 'none',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  ×
                </button>
              </div>
            ))}
            
            {/* Empty slots */}
            {Array.from({ length: 5 - userProfile.profilePictures.length }).map((_, index) => (
              <div
                key={`empty-${index}`}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '8px',
                  backgroundColor: colors.grey.light,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  color: colors.text.light
                }}
              >
                +
              </div>
            ))}
          </div>
        </div>

        {/* Profile Information */}
        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
              Profile Information
            </h3>
            <button
              onClick={() => setIsEditing(!isEditing)}
              style={{
                backgroundColor: isEditing ? colors.grey.medium : colors.primary,
                color: colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              {isEditing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {isEditing ? (
            <div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: colors.text.primary, display: 'block', marginBottom: '8px' }}>
                  Nickname:
                </label>
                <input
                  type="text"
                  value={editForm.nickname}
                  onChange={(e) => setEditForm({ ...editForm, nickname: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: `1px solid ${colors.grey.light}`,
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: colors.background,
                    color: colors.text.primary
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: colors.text.primary, display: 'block', marginBottom: '8px' }}>
                  Email:
                </label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: `1px solid ${colors.grey.light}`,
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: colors.background,
                    color: colors.text.primary
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: colors.text.primary, display: 'block', marginBottom: '8px' }}>
                  Suburb:
                </label>
                <input
                  type="text"
                  value={editForm.suburb}
                  onChange={(e) => setEditForm({ ...editForm, suburb: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '12px',
                    border: `1px solid ${colors.grey.light}`,
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: colors.background,
                    color: colors.text.primary
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: colors.text.primary, display: 'block', marginBottom: '8px' }}>
                  Introduction ({editForm.introduction.length}/250):
                </label>
                <textarea
                  value={editForm.introduction}
                  onChange={(e) => setEditForm({ ...editForm, introduction: e.target.value })}
                  maxLength={250}
                  style={{
                    width: '100%',
                    minHeight: '80px',
                    padding: '12px',
                    border: `1px solid ${colors.grey.light}`,
                    borderRadius: '8px',
                    fontSize: '14px',
                    backgroundColor: colors.background,
                    color: colors.text.primary,
                    resize: 'vertical'
                  }}
                />
              </div>

              <button
                onClick={handleSaveProfile}
                style={{
                  backgroundColor: colors.primary,
                  color: colors.text.white,
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 24px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Save Changes
              </button>
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500', color: colors.text.light }}>Nickname: </span>
                <span style={{ fontSize: '14px', color: colors.text.primary }}>{userProfile.nickname}</span>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500', color: colors.text.light }}>Email: </span>
                <span style={{ fontSize: '14px', color: colors.text.primary }}>{userProfile.email}</span>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500', color: colors.text.light }}>Suburb: </span>
                <span style={{ fontSize: '14px', color: colors.text.primary }}>{userProfile.suburb}</span>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontWeight: '500', color: colors.text.light }}>Introduction: </span>
                <p style={{ fontSize: '14px', color: colors.text.primary, margin: '4px 0 0 0', lineHeight: '20px' }}>
                  {userProfile.introduction}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Additional Features */}
        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px' }}>
            More Features
          </h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
            <button
              onClick={() => navigate('/archive')}
              style={{
                backgroundColor: colors.grey.dark,
                color: colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '16px',
                textAlign: 'center',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>📚</div>
              <span style={{ fontSize: '12px', fontWeight: '600' }}>Digital Archive</span>
            </button>
            
            <button
              onClick={() => navigate('/political-memes')}
              style={{
                backgroundColor: colors.grey.dark,
                color: colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '16px',
                textAlign: 'center',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>😂</div>
              <span style={{ fontSize: '12px', fontWeight: '600' }}>Political Memes</span>
            </button>
            
            <button
              onClick={() => navigate('/about')}
              style={{
                backgroundColor: colors.grey.dark,
                color: colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '16px',
                textAlign: 'center',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>ℹ️</div>
              <span style={{ fontSize: '12px', fontWeight: '600' }}>About Us</span>
            </button>
            
            <button
              onClick={() => navigate('/admin')}
              style={{
                backgroundColor: colors.grey.dark,
                color: colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '16px',
                textAlign: 'center',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>🔧</div>
              <span style={{ fontSize: '12px', fontWeight: '600' }}>Admin</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};