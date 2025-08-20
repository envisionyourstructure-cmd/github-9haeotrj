import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { INFORMATION_CATEGORIES } from '../constants/informationCategories';
import { getArchiveCountByCategory, getTotalArchiveCount, getArchiveItemsByCategory } from '../data/mockArchiveData';

export const DigitalArchiveScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();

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
          Digital Archive
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Categories Grid */}
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {INFORMATION_CATEGORIES.map(category => {
            const itemCount = getArchiveCountByCategory(category.key);
            
            // Get sample items for preview
            const sampleItems = getArchiveItemsByCategory(category.key).slice(0, 3);
            
            return (
              <button
                key={category.key}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '2px solid rgba(99, 102, 241, 0.3)',
                  borderRadius: '16px',
                  padding: '20px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  boxShadow: '0 8px 16px rgba(99, 102, 241, 0.2)',
                  transform: 'translateY(0)',
                  transition: 'all 0.2s ease',
                  fontFamily: 'Montserrat, Inter, sans-serif',
                  opacity: itemCount > 0 ? 1 : 0.6,
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onClick={() => {
                  if (itemCount > 0) {
                    navigate(`/archive/${category.key}`);
                  }
                }}
                onMouseDown={(e) => {
                  if (itemCount > 0) {
                    e.currentTarget.style.transform = 'translateY(2px)';
                    e.currentTarget.style.boxShadow = '0 4px 8px rgba(99, 102, 241, 0.2)';
                  }
                }}
                onMouseUp={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 16px rgba(99, 102, 241, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 8px 16px rgba(99, 102, 241, 0.2)';
                }}
                disabled={itemCount === 0}
              >
                {/* Background preview of files */}
                {sampleItems.length > 0 && (
                  <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    opacity: 0.1,
                    display: 'flex',
                    flexWrap: 'wrap',
                    overflow: 'hidden'
                  }}>
                    {sampleItems.map((item, index) => (
                      <div
                        key={item.id}
                        style={{
                          width: '33.33%',
                          height: '50%',
                          backgroundImage: item.fileType === 'image' ? `url(${item.fileUrl})` : 'none',
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          backgroundColor: item.fileType !== 'image' ? '#6366F1' : 'transparent'
                        }}
                      />
                    ))}
                  </div>
                )}
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, margin: 0, position: 'relative', zIndex: 1 }}>
                    {category.title}
                  </h4>
                </div>
                {itemCount === 0 && (
                  <p style={{ fontSize: '12px', color: colors.text.secondary, opacity: 0.6, margin: '8px 0 0 0', fontStyle: 'italic', position: 'relative', zIndex: 1 }}>
                    No items yet - help us by submitting verified information
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};