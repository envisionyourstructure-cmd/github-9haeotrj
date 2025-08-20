import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { MOCK_MEMES } from '../data/mockMemes';
import { Meme } from '../types';

export const PoliticalMemesScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMeme, setSelectedMeme] = useState<Meme | null>(null);

  const filteredMemes = useMemo(() => {
    if (!searchQuery.trim()) {
      return MOCK_MEMES;
    }
    
    const query = searchQuery.toLowerCase();
    return MOCK_MEMES.filter(meme =>
      meme.caption.toLowerCase().includes(query) ||
      (meme.uploader && meme.uploader.toLowerCase().includes(query))
    );
  }, [searchQuery]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: colors.background }}>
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
            cursor: 'pointer'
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
        {/* Search Banner */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: colors.surface,
          margin: '0 0 20px 0',
          borderRadius: '12px',
          padding: '12px 16px'
        }}>
          <input
            style={{
              flex: 1,
              fontSize: '16px',
              border: 'none',
              outline: 'none',
              backgroundColor: 'transparent',
              color: colors.text.primary
            }}
            placeholder="Search memes by caption or uploader..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Results Count */}
        <p style={{ fontSize: '14px', color: colors.text.light, margin: '0 0 16px 0' }}>
          {filteredMemes.length} meme{filteredMemes.length !== 1 ? 's' : ''} found
        </p>

        {/* Memes Grid */}
        {filteredMemes.length > 0 ? (
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(3, 1fr)', 
            gap: '8px',
            marginBottom: '20px'
          }}>
            {filteredMemes.map(meme => (
              <div
                key={meme.id}
                style={{
                  cursor: 'pointer',
                  position: 'relative',
                  aspectRatio: '1',
                  overflow: 'hidden',
                  borderRadius: '0'
                }}
                onClick={() => setSelectedMeme(meme)}
              >
                <img
                  src={meme.imageUrl}
                  alt={meme.caption}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                  onError={(e) => {
                    // Fallback for broken images
                    e.currentTarget.src = 'https://images.pexels.com/photos/6077326/pexels-photo-6077326.jpeg?auto=compress&cs=tinysrgb&w=800';
                  }}
                />
                {/* Caption overlay on hover */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                  color: colors.text.white,
                  padding: '20px 8px 8px 8px',
                  fontSize: '12px',
                  lineHeight: '16px',
                  opacity: 0,
                  transition: 'opacity 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.opacity = '1';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.opacity = '0';
                }}
                >
                  {meme.caption.length > 60 ? `${meme.caption.substring(0, 60)}...` : meme.caption}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            backgroundColor: colors.surface,
            borderRadius: '12px',
            padding: '40px',
            textAlign: 'center'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '8px' }}>
              No Memes Found
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '20px' }}>
              Try adjusting your search terms or browse all available memes.
            </p>
          </div>
        )}
      </div>

      {/* Full-Screen Meme Modal */}
      {selectedMeme && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.95)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000,
          padding: '20px'
        }}>
          {/* Close Button */}
          <button
            onClick={() => setSelectedMeme(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              color: colors.text.white,
              fontSize: '24px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            ×
          </button>

          {/* Meme Image */}
          <img
            src={selectedMeme.imageUrl}
            alt={selectedMeme.caption}
            style={{
              maxWidth: '90%',
              maxHeight: '70%',
              objectFit: 'contain',
              borderRadius: '8px',
              marginBottom: '20px'
            }}
          />

          {/* Meme Details */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '12px',
            padding: '20px',
            maxWidth: '90%',
            textAlign: 'center'
          }}>
            <p style={{
              fontSize: '16px',
              color: colors.text.white,
              lineHeight: '22px',
              margin: '0 0 12px 0',
              fontWeight: '500'
            }}>
              {selectedMeme.caption}
            </p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                fontSize: '14px',
                color: colors.text.white,
                opacity: 0.8
              }}>
                {selectedMeme.uploader || 'Anonymous'}
              </span>
              <span style={{
                fontSize: '12px',
                color: colors.text.white,
                opacity: 0.6
              }}>
                {formatDate(selectedMeme.uploadedAt)}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};