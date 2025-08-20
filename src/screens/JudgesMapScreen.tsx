import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

export const JudgesMapScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();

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
          onClick={() => navigate('/judges')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
          Judges Map
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ 
          backgroundColor: colors.surface, 
          borderRadius: '12px', 
          padding: '40px 20px', 
          textAlign: 'center',
          marginBottom: '20px'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🗺️</div>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '12px' }}>
            Judges Map Coming Soon
          </h2>
          <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '20px', marginBottom: '20px' }}>
            We're working on an interactive map showing the locations and jurisdictions of Australian judges and courts.
          </p>
          <button
            onClick={() => navigate('/judges')}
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
            View Judges List
          </button>
        </div>

        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '12px' }}>
            What to Expect
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: colors.primary, marginRight: '12px' }} />
              <span style={{ fontSize: '14px', color: colors.text.secondary }}>
                Interactive map of Australian courts and jurisdictions
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: colors.primary, marginRight: '12px' }} />
              <span style={{ fontSize: '14px', color: colors.text.secondary }}>
                Judge location and activity tracking
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: colors.primary, marginRight: '12px' }} />
              <span style={{ fontSize: '14px', color: colors.text.secondary }}>
                Court case locations and outcomes
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};