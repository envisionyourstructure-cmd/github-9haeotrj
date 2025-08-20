import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { PARLIAMENT_MEMBERS } from '../data/parliamentMembers.ts';
import { InformationSection } from '../components/InformationSection';
import { INFORMATION_CATEGORIES } from '../constants/informationCategories.ts';

export const MemberDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const member = PARLIAMENT_MEMBERS.find(m => m.id === id);

  if (!member) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: colors.background, padding: '20px' }}>
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
          <h2 style={{ color: colors.text.primary }}>Member not found</h2>
          <button onClick={() => navigate('/')} style={{ marginTop: '20px', padding: '10px 20px' }}>
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  // Mock detailed information for the member
  const memberDetails = {
    personalBackground: [
      { label: 'Education', value: 'University of Sydney (BA), Australian National University (MA)' },
      { label: 'Previous Career', value: 'Teacher, Union Representative, Local Councillor' },
      { label: 'Family', value: 'Married, 2 children' }
    ],
    financialInterests: [
      { label: 'Investment Portfolio', value: 'Superannuation fund, term deposits' },
      { label: 'Property Holdings', value: 'Family home, small investment property' },
      { label: 'Other Assets', value: 'Shares in Australian companies (under $50,000)' }
    ],
    publicStatements: [
      { label: 'Recent Speeches', value: 'Climate action in Parliament (March 2024)' },
      { label: 'Policy Positions', value: 'Healthcare reform, education funding' },
      { label: 'Media Appearances', value: 'ABC Q&A, Sky News interviews' }
    ],
    politicalConnections: [
      { label: 'Party Positions', value: 'Shadow Minister for Education' },
      { label: 'Committee Memberships', value: 'Education and Employment Committee' },
      { label: 'Factional Alignment', value: 'Progressive wing of party' }
    ],
    businessInterests: [
      { label: 'Current Directorships', value: 'None' },
      { label: 'Previous Business Roles', value: 'Board member - Local Community Centre' },
      { label: 'Consulting Work', value: 'Educational consulting (ceased upon election)' }
    ],
    familyConnections: [
      { label: 'Spouse Occupation', value: 'Nurse at public hospital' },
      { label: 'Family Business Interests', value: 'None' },
      { label: 'Potential Conflicts', value: 'Healthcare policy interest due to spouse\'s profession' }
    ]
  };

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
          onClick={() => navigate(`/members/${member.chamber}`)}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
          {member.name}
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Member Header */}
        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: member.party === 'Labor' ? '#E53E3E' : member.party === 'Liberal' ? '#3182CE' : member.party === 'Greens' ? '#38A169' : colors.grey.medium,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '16px',
              fontSize: '24px',
              color: colors.text.white
            }}>
              🏛️
            </div>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 4px 0' }}>
                {member.name}
              </h2>
              <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 4px 0' }}>
                {member.party} • {member.electorate}
              </p>
              <p style={{ fontSize: '12px', color: colors.text.light, margin: 0 }}>
                {member.chamber}
              </p>
            </div>
          </div>

          <button
            onClick={() => setModalVisible(true)}
            style={{
              backgroundColor: colors.primary,
              color: colors.text.white,
              border: 'none',
              borderRadius: '8px',
              padding: '8px 16px',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            View Contact Details
          </button>
        </div>

        
        {INFORMATION_CATEGORIES.map(category => (
          <InformationSection
            key={category.key}
            category={category}
            data={memberDetails[category.key]}
            memberName={member.name}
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
            backgroundColor: colors.surface,
            borderRadius: '16px',
            padding: '20px',
            width: '90%',
            maxWidth: '400px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
                Contact {member.name}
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

            <div style={{ marginBottom: '16px' }}>
              <div style={{ marginBottom: '12px' }}>
                <strong style={{ color: colors.text.primary }}>Office Phone:</strong>
                <p style={{ margin: '4px 0', color: colors.text.secondary }}>(02) 6277 4000</p>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <strong style={{ color: colors.text.primary }}>Email:</strong>
                <p style={{ margin: '4px 0', color: colors.text.secondary }}>
                  {member.name.toLowerCase().replace(/\s+/g, '.')}@aph.gov.au
                </p>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <strong style={{ color: colors.text.primary }}>Electorate Office:</strong>
                <p style={{ margin: '4px 0', color: colors.text.secondary }}>
                  {member.electorate} Electorate Office<br />
                  Contact via Parliament House
                </p>
              </div>
            </div>

            <button
              onClick={() => setModalVisible(false)}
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