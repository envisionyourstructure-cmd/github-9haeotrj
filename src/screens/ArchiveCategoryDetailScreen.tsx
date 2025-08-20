import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { MOCK_ARCHIVE_DATA } from '../data/mockArchiveData.ts';

export const ArchiveCategoryDetailScreen: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [selectedDocument, setSelectedDocument] = useState<any>(null);
  
  const categoryData = MOCK_ARCHIVE_DATA.find(cat => 
    cat.title.toLowerCase().replace(/\s+/g, '-') === category
  );

  if (!categoryData) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: colors.background, padding: '20px' }}>
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
          <h2 style={{ color: colors.text.primary }}>Category not found</h2>
          <button onClick={() => navigate('/archive')} style={{ marginTop: '20px', padding: '10px 20px' }}>
            Back to Archive
          </button>
        </div>
      </div>
    );
  }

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
          onClick={() => navigate('/archive')}
        >
          ←
        </button>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
            {categoryData.title}
          </h1>
          <p style={{ fontSize: '12px', color: colors.text.secondary, margin: 0 }}>
            {categoryData.documents.length} documents
          </p>
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '20px' }}>
            {categoryData.description}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {categoryData.documents.map(doc => (
            <div
              key={doc.id}
              onClick={() => setSelectedDocument(doc)}
              style={{
                backgroundColor: colors.surface,
                borderRadius: '12px',
                padding: '16px',
                cursor: 'pointer',
                border: `1px solid ${colors.grey.light}`,
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, margin: 0, flex: 1 }}>
                  {doc.title}
                </h3>
                <span style={{ 
                  fontSize: '10px', 
                  color: colors.text.light,
                  backgroundColor: colors.grey.light,
                  padding: '4px 8px',
                  borderRadius: '12px',
                  marginLeft: '12px'
                }}>
                  {doc.type.toUpperCase()}
                </span>
              </div>
              
              <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 8px 0', lineHeight: '20px' }}>
                {doc.summary}
              </p>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', color: colors.text.light }}>
                  {new Date(doc.date).toLocaleDateString('en-AU')}
                </span>
                <span style={{ fontSize: '12px', color: colors.primary, fontWeight: '600' }}>
                  View Document →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Document Detail Modal */}
      {selectedDocument && (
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
            padding: '24px',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '80vh',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
                {selectedDocument.title}
              </h2>
              <button
                onClick={() => setSelectedDocument(null)}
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

            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', gap: '16px', marginBottom: '12px' }}>
                <span style={{ fontSize: '12px', color: colors.text.light }}>
                  Type: {selectedDocument.type.toUpperCase()}
                </span>
                <span style={{ fontSize: '12px', color: colors.text.light }}>
                  Date: {new Date(selectedDocument.date).toLocaleDateString('en-AU')}
                </span>
              </div>
              
              <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '22px', marginBottom: '16px' }}>
                {selectedDocument.summary}
              </p>
              
              <div style={{ 
                backgroundColor: colors.background, 
                borderRadius: '8px', 
                padding: '16px',
                fontSize: '13px',
                color: colors.text.secondary,
                lineHeight: '20px',
                fontFamily: 'monospace'
              }}>
                {selectedDocument.content}
              </div>
            </div>

            <button
              onClick={() => setSelectedDocument(null)}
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