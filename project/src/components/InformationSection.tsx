import React, { useState } from 'react';
import { InformationCategory } from '../types';
import { Colors } from '../constants/colors';

interface InformationSectionProps {
  category: InformationCategory;
  data: string[] | string | undefined;
  memberName: string;
}

export const InformationSection: React.FC<InformationSectionProps> = ({
  category,
  data,
  memberName,
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [tipText, setTipText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitTip = async () => {
    if (!tipText.trim()) {
      alert('Please enter some information before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      // In a real app, this would send an email or API request
      const subject = `Information Tip for ${memberName} - ${category.title}`;
      const body = `Member: ${memberName}\nCategory: ${category.title}\nInformation: ${tipText}\n\nPlease verify this information before adding to the app.\n\nSubmitted via On Notice App`;
      
      const mailtoUrl = `mailto:admin@onnotice.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(mailtoUrl);
      
      alert('Thank you! Your information tip has been submitted for review. We appreciate your contribution to transparency.');
      setModalVisible(false);
      setTipText('');
    } catch (error) {
      alert('Failed to submit your tip. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderData = () => {
    if (!data || (Array.isArray(data) && data.length === 0)) {
      return (
        <p style={{ fontSize: '14px', color: Colors.text.light, fontStyle: 'italic' }}>
          No information available. Help us by submitting verified information.
        </p>
      );
    }

    if (Array.isArray(data)) {
      return data.map((item, index) => (
        <p key={index} style={{ fontSize: '14px', color: Colors.text.secondary, marginBottom: '4px', lineHeight: '20px' }}>
          • {item}
        </p>
      ));
    }

    return <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px' }}>{data}</p>;
  };

  return (
    <div style={{
      backgroundColor: Colors.surface,
      borderRadius: '12px',
      margin: '8px 0',
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '16px',
        borderBottom: `1px solid ${Colors.grey.light}`
      }}>
        <div style={{ flex: 1, marginRight: '16px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '600', color: Colors.text.primary, margin: '0 0 4px 0' }}>
            {category.title}
          </h3>
          <p style={{ fontSize: '12px', color: Colors.text.light, margin: 0 }}>
            {category.description}
          </p>
        </div>
        <button
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: Colors.grey.light,
            padding: '8px 12px',
            borderRadius: '20px',
            border: 'none',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: '500'
          }}
          onClick={() => setModalVisible(true)}
        >
          <span style={{ marginRight: '4px' }}>ℹ️</span>
          Submit Tip
        </button>
      </div>
      <div style={{ padding: '16px' }}>
        {renderData()}
      </div>

      {modalVisible && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: Colors.surface,
            borderRadius: '16px',
            padding: '20px',
            width: '90%',
            maxWidth: '500px',
            maxHeight: '80%',
            overflow: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: 0 }}>
                Submit Information Tip
              </h3>
              <button
                onClick={() => setModalVisible(false)}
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

            <p style={{ fontSize: '14px', color: Colors.text.secondary, marginBottom: '16px' }}>
              {category.title} for {memberName}
            </p>

            <textarea
              style={{
                width: '100%',
                minHeight: '120px',
                border: `1px solid ${Colors.grey.light}`,
                borderRadius: '8px',
                padding: '12px',
                fontSize: '14px',
                marginBottom: '16px',
                resize: 'vertical'
              }}
              placeholder={`Enter information about ${category.title.toLowerCase()}...`}
              value={tipText}
              onChange={(e) => setTipText(e.target.value)}
            />

            <p style={{ fontSize: '12px', color: Colors.text.light, marginBottom: '20px', lineHeight: '16px' }}>
              All submissions will be verified before publication. Please ensure information is accurate and from reliable sources.
            </p>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <button
                style={{
                  flex: 1,
                  padding: '12px',
                  marginRight: '8px',
                  borderRadius: '8px',
                  border: `1px solid ${Colors.grey.medium}`,
                  backgroundColor: 'transparent',
                  color: Colors.text.secondary,
                  fontSize: '16px',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}
                onClick={() => setModalVisible(false)}
              >
                Cancel
              </button>
              <button
                style={{
                  flex: 1,
                  padding: '12px',
                  marginLeft: '8px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: isSubmitting ? Colors.grey.medium : Colors.primary,
                  color: Colors.text.white,
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: isSubmitting ? 'not-allowed' : 'pointer'
                }}
                onClick={handleSubmitTip}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Tip'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};