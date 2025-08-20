import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { MOCK_ARCHIVE_DATA } from '../data/mockArchiveData.ts';

export const DigitalArchiveScreen: React.FC = () => {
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
          onClick={() => navigate('/')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
          Digital Archive
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '20px' }}>
            Access historical documents, parliamentary records, and verified political information from Australia's democratic institutions.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {MOCK_ARCHIVE_DATA.map(category => (
            <div
              key={category.id}
              onClick={() => navigate(`/archive/${category.title.toLowerCase().replace(/\s+/g, '-')}`)}
              style={{
                backgroundColor: colors.surface,
                borderRadius: '12px',
                padding: '20px',
                cursor: 'pointer',
                border: `1px solid ${colors.grey.light}`,
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ fontSize: '24px', marginRight: '12px' }}>
                  {category.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 4px 0' }}>
                    {category.title}
                  </h3>
                  <p style={{ fontSize: '12px', color: colors.text.light, margin: 0 }}>
                    {category.documents.length} documents available
                  </p>
                </div>
                <div style={{ fontSize: '16px', color: colors.text.light }}>
                  →
                </div>
              </div>
              
              <p style={{ fontSize: '14px', color: colors.text.secondary, margin: 0, lineHeight: '20px' }}>
                {category.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};