import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { MOCK_MEMES } from '../data/mockMemes.ts';

export const PoliticalMemesScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [selectedMeme, setSelectedMeme] = useState<any>(null);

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
          Political Memes
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '20px' }}>
            A collection of political humor and commentary from the Australian community. All content is moderated for appropriateness.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
          {MOCK_MEMES.map(meme => (
            <div
              key={meme.id}
              onClick={() => setSelectedMeme(meme)}
              style={{
                backgroundColor: colors.surface,
                borderRadius: '12px',
                overflow: 'hidden',
                cursor: 'pointer',
                border: `1px solid ${colors.grey.light}`,
                transition: 'all 0.2s ease'
              }}
            >
              <img
                src={meme.imageUrl}
                alt={meme.caption}
                style={{
                  width: '100%',
                  height: '200px',
                  objectFit: 'cover'
                }}
                onError={(e) => {
                  e.currentTarget.src = 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400';
                }}
              />
              <div style={{ padding: '16px' }}>
                <p style={{ fontSize: '14px', color: colors.text.primary, margin: '0 0 8px 0', lineHeight: '20px' }}>
                  {meme.caption}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', color: colors.text.light }}>
                    By: {meme.uploader || 'Anonymous'}
                  </span>
                  <span style={{ fontSize: '12px', color: colors.text.light }}>
                    {new Date(meme.uploadedAt).toLocaleDateString('en-AU')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Meme Detail Modal */}
      {selectedMeme && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          <div style={{
            backgroundColor: colors.surface,
            borderRadius: '16px',
            padding: '20px',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
                Political Meme
              </h3>
              <button
                onClick={() => setSelectedMeme(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  color: colors.text.secondary
                }}
              >
                ×
              </button>
            </div>

            <img
              src={selectedMeme.imageUrl}
              alt={selectedMeme.caption}
              style={{
                width: '100%',
                borderRadius: '8px',
                marginBottom: '16px'
              }}
              onError={(e) => {
                e.currentTarget.src = 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400';
              }}
            />

            <p style={{ fontSize: '16px', color: colors.text.primary, marginBottom: '16px', lineHeight: '24px' }}>
              {selectedMeme.caption}
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <span style={{ fontSize: '12px', color: colors.text.light }}>
                Uploaded by: {selectedMeme.uploader || 'Anonymous'}
              </span>
              <span style={{ fontSize: '12px', color: colors.text.light }}>
                {new Date(selectedMeme.uploadedAt).toLocaleDateString('en-AU')}
              </span>
            </div>

            <button
              onClick={() => setSelectedMeme(null)}
              style={{
                width: '100%',
                backgroundColor: colors.primary,
                color: colors.text.white,
                border: 'none',
                borderRadius: '8px',
                padding: '12px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};