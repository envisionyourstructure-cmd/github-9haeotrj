import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PARLIAMENT_MEMBERS } from '../data/parliamentMembers.ts';

export const AdminScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState('overview');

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
          Admin Dashboard
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Tab Navigation */}
        <div style={{ display: 'flex', marginBottom: '20px', backgroundColor: colors.surface, borderRadius: '8px', padding: '4px' }}>
          {[
            { id: 'overview', label: 'Overview', icon: '📊' },
            { id: 'members', label: 'Members', icon: '👥' },
            { id: 'content', label: 'Content', icon: '📝' },
            { id: 'users', label: 'Users', icon: '👤' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                flex: 1,
                padding: '12px 8px',
                backgroundColor: activeTab === tab.id ? colors.primary : 'transparent',
                color: activeTab === tab.id ? colors.text.white : colors.text.secondary,
                border: 'none',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '600',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              <div style={{ marginBottom: '4px' }}>{tab.icon}</div>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '20px' }}>
              <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>👥</div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary }}>227</div>
                <div style={{ fontSize: '12px', color: colors.text.secondary }}>Parliament Members</div>
              </div>
              <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>⚖️</div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary }}>7</div>
                <div style={{ fontSize: '12px', color: colors.text.secondary }}>High Court Judges</div>
              </div>
              <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>💬</div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary }}>1,247</div>
                <div style={{ fontSize: '12px', color: colors.text.secondary }}>Active Chat Users</div>
              </div>
              <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '16px', textAlign: 'center' }}>
                <div style={{ fontSize: '24px', marginBottom: '8px' }}>📊</div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary }}>98.2%</div>
                <div style={{ fontSize: '12px', color: colors.text.secondary }}>Data Accuracy</div>
              </div>
            </div>

            <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px' }}>
                Recent Activity
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { action: 'New member profile updated', user: 'System', time: '2 minutes ago', type: 'update' },
                  { action: 'Chat message flagged for review', user: 'User #1247893', time: '5 minutes ago', type: 'flag' },
                  { action: 'Archive document uploaded', user: 'Admin', time: '12 minutes ago', type: 'upload' },
                  { action: 'New user registered', user: 'User #1247894', time: '18 minutes ago', type: 'user' }
                ].map((activity, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', padding: '12px', backgroundColor: colors.background, borderRadius: '8px' }}>
                    <div style={{ 
                      width: '8px', 
                      height: '8px', 
                      borderRadius: '50%', 
                      backgroundColor: activity.type === 'flag' ? '#EF4444' : colors.primary,
                      marginRight: '12px'
                    }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '14px', color: colors.text.primary, fontWeight: '500' }}>
                        {activity.action}
                      </div>
                      <div style={{ fontSize: '12px', color: colors.text.secondary }}>
                        {activity.user} • {activity.time}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Members Tab */}
        {activeTab === 'members' && (
          <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px' }}>
              Member Management
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.secondary, marginBottom: '16px' }}>
              Manage parliament member profiles, update information, and verify data accuracy.
            </p>
            <button
              style={{
                backgroundColor: colors.primary,
                color: colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Add New Member
            </button>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px' }}>
              Content Moderation
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.secondary, marginBottom: '16px' }}>
              Review flagged chat messages, moderate political memes, and manage archive submissions.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                style={{
                  backgroundColor: colors.primary,
                  color: colors.text.white,
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Review Queue
              </button>
              <button
                style={{
                  backgroundColor: colors.grey.medium,
                  color: colors.text.white,
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Archive Manager
              </button>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px' }}>
              User Management
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.secondary, marginBottom: '16px' }}>
              Monitor user activity, manage accounts, and handle support requests.
            </p>
            <button
              style={{
                backgroundColor: colors.primary,
                color: colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              View User Reports
            </button>
          </div>
        )}
      </div>

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};