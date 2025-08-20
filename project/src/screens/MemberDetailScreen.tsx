import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PARLIAMENT_MEMBERS } from '../data/parliamentMembers';
import { INFORMATION_CATEGORIES } from '../constants/informationCategories';
import { MemberDetails } from '../types';

const Colors = {
  primary: '#00CED1',
  secondary: '#1E3A8A',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: {
    primary: '#000000',
    secondary: '#4B5563',
    light: '#9CA3AF',
    white: '#FFFFFF'
  },
  grey: {
    light: '#F3F4F6',
    medium: '#6B7280'
  }
};

export const MemberDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [tipText, setTipText] = useState('');

  const member = PARLIAMENT_MEMBERS.find(m => m.id === id);

  if (!member) {
    return <div>Member not found</div>;
  }

  // Sample data - in a real app this would come from an API
  const memberDetails: MemberDetails = {
    homeAddress: undefined,
    investmentProperties: [],
    businessVentures: [],
    localHangouts: [],
    holidaySpots: [],
    familyNames: [],
    familyAddresses: [],
    schoolAddresses: [],
    businessAddresses: [],
    futureVentures: [],
    other: [],
  };

  const handleSubmitTip = () => {
    if (!tipText.trim()) {
      alert('Please enter some information before submitting.');
      return;
    }

    // In a real app, this would send an email or API request
    const subject = `Information Tip for ${member.name} - ${selectedCategory.title}`;
    const body = `Member: ${member.name}\nCategory: ${selectedCategory.title}\nInformation: ${tipText}\n\nPlease verify this information before adding to the app.\n\nSubmitted via On Notice App`;
    
    const mailtoUrl = `mailto:admin@onnotice.app?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl);
    
    alert('Thank you! Your information tip has been submitted for review. We appreciate your contribution to transparency.');
    setModalVisible(false);
    setTipText('');
  };

  const InformationSection: React.FC<{ category: any; data: any }> = ({ category, data }) => {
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
            onClick={() => {
              setSelectedCategory(category);
              setModalVisible(true);
            }}
          >
            <span style={{ marginRight: '4px' }}>ℹ️</span>
            Submit Tip
          </button>
        </div>
        <div style={{ padding: '16px' }}>
          {renderData()}
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: Colors.background }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '16px',
        backgroundColor: Colors.surface,
        borderBottom: `1px solid ${Colors.grey.light}`
      }}>
        <button
          style={{
            background: 'none',
            border: 'none',
            fontSize: '24px',
            marginRight: '16px',
            cursor: 'pointer',
            fontFamily: 'Montserrat, Inter, sans-serif'
          }}
          onClick={() => navigate(-1)}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: Colors.text.primary, margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
          Member Details
        </h1>
      </div>

      <div style={{ backgroundColor: Colors.surface, padding: '20px', display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '40px',
            backgroundColor: Colors.primary,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '20px'
          }}
        >
          <span style={{ color: Colors.text.white, fontSize: '24px', fontWeight: 'bold' }}>
            {member.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 4px 0' }}>
            {member.name}
          </h2>
          {member.position && (
            <p style={{ fontSize: '16px', color: Colors.primary, fontWeight: '600', margin: '0 0 4px 0' }}>
              {member.position}
            </p>
          )}
          <p style={{ fontSize: '16px', color: Colors.secondary, margin: '0 0 4px 0' }}>
            {member.party}
          </p>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, margin: '0 0 2px 0' }}>
            {member.electorate}, {member.state}
          </p>
          <p style={{ fontSize: '14px', color: Colors.text.light, margin: 0 }}>
            {member.house}
          </p>
        </div>
      </div>

      {member.email && (
        <div style={{ backgroundColor: Colors.surface, margin: '0 16px 16px 16px', borderRadius: '12px', padding: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 12px 0' }}>
            Contact Information
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ marginRight: '12px', fontSize: '20px' }}>📧</span>
            <span style={{ fontSize: '14px', color: Colors.text.secondary }}>{member.email}</span>
          </div>
        </div>
      )}

      <div style={{ padding: '0 16px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 12px 0' }}>
          Detailed Information
        </h3>
        <p style={{ fontSize: '14px', color: Colors.text.secondary, margin: '0 0 16px 0', lineHeight: '20px' }}>
          Help improve transparency by submitting verified information about your representatives.
        </p>
        
        {INFORMATION_CATEGORIES.map(category => (
          <InformationSection
            key={category.key}
            category={category}
            data={memberDetails[category.key]}
          />
        ))}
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
              {selectedCategory?.title} for {member.name}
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
              placeholder={`Enter information about ${selectedCategory?.title.toLowerCase()}...`}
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
                  backgroundColor: Colors.primary,
                  color: Colors.text.white,
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
                onClick={handleSubmitTip}
              >
                Submit Tip
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};