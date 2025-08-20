import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { INFORMATION_CATEGORIES } from '../constants/informationCategories';
import { getArchiveItemsByCategory } from '../data/mockArchiveData';
import { ArchiveItem } from '../types';

export const ArchiveCategoryDetailScreen: React.FC = () => {
  const { categoryKey } = useParams<{ categoryKey: string }>();
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [selectedItem, setSelectedItem] = useState<ArchiveItem | null>(null);

  const category = INFORMATION_CATEGORIES.find(cat => cat.key === categoryKey);
  const archiveItems = categoryKey ? getArchiveItemsByCategory(categoryKey) : [];

  if (!category) {
    return <div>Category not found</div>;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-AU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const renderMediaPreview = (item: ArchiveItem) => {
    const baseStyle = {
      width: '100%',
      height: '200px',
      objectFit: 'cover' as const,
      borderRadius: '8px',
      position: 'relative' as const
    };

    switch (item.fileType) {
      case 'image':
        return (
          <div style={{ position: 'relative' }}>
            <img
              src={item.fileUrl}
              alt={item.fileName}
              style={baseStyle}
              onError={(e) => {
                // Fallback for broken images
                e.currentTarget.src = 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=800';
              }}
            />
            {/* Member name overlay */}
            <div style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: colors.text.white,
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              {item.memberName}
            </div>
          </div>
        );
      
      case 'pdf':
        return (
          <div style={{ position: 'relative', height: '200px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
            <iframe
              src={item.fileUrl}
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: '8px'
              }}
              title={item.fileName}
            />
            {/* Member name overlay */}
            <div style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              backgroundColor: 'rgba(220, 38, 38, 0.9)',
              color: colors.text.white,
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              {item.memberName}
            </div>
            {/* PDF indicator */}
            <div style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              backgroundColor: 'rgba(220, 38, 38, 0.9)',
              color: colors.text.white,
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '10px',
              fontWeight: '600'
            }}>
              PDF
            </div>
          </div>
        );
      
      case 'video':
        return (
          <div style={{ position: 'relative' }}>
            <video
              src={item.fileUrl}
              style={baseStyle}
              controls
              preload="metadata"
              onError={(e) => {
                // Fallback for broken videos
                console.error('Video failed to load:', item.fileUrl);
              }}
            />
            {/* Member name overlay */}
            <div style={{
              position: 'absolute',
              top: '8px',
              left: '8px',
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: colors.text.white,
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: '12px',
              fontWeight: '600'
            }}>
              {item.memberName}
            </div>
          </div>
        );
      
      default:
        return (
          <div style={{
            ...baseStyle,
            backgroundColor: colors.grey.light,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            color: colors.text.secondary
          }}>
            Unsupported file type
          </div>
        );
    }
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
          onClick={() => navigate('/archive')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
          {category.title}
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Category Header */}
        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 8px 0' }}>
            {category.title}
          </h2>
          <p style={{ fontSize: '16px', color: colors.text.secondary, margin: '0 0 16px 0', lineHeight: '22px' }}>
            {category.description}
          </p>
          <div style={{
            backgroundColor: colors.primary,
            color: colors.text.white,
            padding: '8px 16px',
            borderRadius: '20px',
            display: 'inline-block',
            fontSize: '14px',
            fontWeight: '600'
          }}>
            {archiveItems.length} Item{archiveItems.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Archive Items Grid */}
        {archiveItems.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {archiveItems.map(item => (
              <div
                key={item.id}
                style={{
                  backgroundColor: colors.surface,
                  borderRadius: '12px',
                  padding: '16px',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
                onClick={() => setSelectedItem(item)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                }}
              >
                {/* Media Preview */}
                <div style={{ marginBottom: '12px' }}>
                  {renderMediaPreview(item)}
                </div>

                {/* Item Details */}
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 4px 0' }}>
                    {item.memberName}
                  </h3>
                  <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 8px 0' }}>
                    {item.description || item.fileName}
                  </p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{
                      fontSize: '12px',
                      color: colors.text.light,
                      backgroundColor: colors.grey.light,
                      padding: '2px 6px',
                      borderRadius: '4px'
                    }}>
                      {item.fileType.toUpperCase()}
                    </span>
                    <span style={{ fontSize: '12px', color: colors.text.light }}>
                      {formatDate(item.uploadedAt)}
                    </span>
                  </div>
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
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📂</div>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '8px' }}>
              No Items Yet
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '20px' }}>
              This category doesn't have any archived items yet. Help improve transparency by submitting verified information about your representatives.
            </p>
          </div>
        )}
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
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
            width: '90%',
            maxWidth: '600px',
            maxHeight: '80%',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
                Archive Item Details
              </h3>
              <button
                onClick={() => setSelectedItem(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '24px',
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                ×
              </button>
            </div>

            {/* Full Media Display */}
            <div style={{ marginBottom: '16px' }}>
              {selectedItem.fileType === 'image' && (
                <img
                  src={selectedItem.fileUrl}
                  alt={selectedItem.fileName}
                  style={{ width: '100%', maxHeight: '400px', objectFit: 'contain', borderRadius: '8px' }}
                />
              )}
              {selectedItem.fileType === 'pdf' && (
                <iframe
                  src={selectedItem.fileUrl}
                  style={{ width: '100%', height: '400px', border: 'none', borderRadius: '8px' }}
                  title={selectedItem.fileName}
                />
              )}
              {selectedItem.fileType === 'video' && (
                <video
                  src={selectedItem.fileUrl}
                  controls
                  style={{ width: '100%', maxHeight: '400px', borderRadius: '8px' }}
                />
              )}
            </div>

            {/* Item Information */}
            <div>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 8px 0' }}>
                {selectedItem.memberName}
              </h4>
              <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 12px 0' }}>
                {selectedItem.description}
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px', fontSize: '12px' }}>
                <div>
                  <strong>File Type:</strong> {selectedItem.fileType.toUpperCase()}
                </div>
                <div>
                  <strong>File Name:</strong> {selectedItem.fileName}
                </div>
                <div>
                  <strong>Uploaded:</strong> {formatDate(selectedItem.uploadedAt)}
                </div>
                {selectedItem.verifiedAt && (
                  <div>
                    <strong>Verified:</strong> {formatDate(selectedItem.verifiedAt)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};