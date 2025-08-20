import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { PARLIAMENT_MEMBERS } from '../data/parliamentMembers.ts';

const MemberCard: React.FC<{ member: any }> = ({ member }) => {
  const navigate = useNavigate();
  const { colors } = useTheme();

  const getPartyColor = (party: string) => {
    switch (party) {
      case 'Labor': return '#E53E3E';
      case 'Liberal': return '#3182CE';
      case 'Greens': return '#38A169';
      case 'National': return '#D69E2E';
      default: return colors.grey.medium;
    }
  };

  return (
    <div
      onClick={() => navigate(`/member/${member.id}`)}
      style={{
        backgroundColor: colors.surface,
        borderRadius: '12px',
        padding: '16px',
        marginBottom: '12px',
        cursor: 'pointer',
        border: `1px solid ${colors.grey.light}`,
        transition: 'all 0.2s ease'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          backgroundColor: getPartyColor(member.party),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '12px',
          fontSize: '20px',
          color: colors.text.white
        }}>
          🏛️
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 4px 0' }}>
            {member.name}
          </h3>
          <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 4px 0' }}>
            {member.party} • {member.electorate}
          </p>
          <p style={{ fontSize: '12px', color: colors.text.light, margin: 0 }}>
            {member.chamber}
          </p>
        </div>
        <div style={{ fontSize: '16px', color: colors.text.light }}>
          →
        </div>
      </div>
    </div>
  );
};

export const MembersListScreen: React.FC = () => {
  const { chamber } = useParams<{ chamber: string }>();
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredMembers = PARLIAMENT_MEMBERS.filter(member => {
    const matchesChamber = chamber ? member.chamber === chamber : true;
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.party.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.electorate.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesChamber && matchesSearch;
  });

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
          {chamber || 'Parliament Members'}
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Search members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: `1px solid ${colors.grey.light}`,
              borderRadius: '8px',
              fontSize: '16px',
              backgroundColor: colors.surface,
              color: colors.text.primary
            }}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <p style={{ fontSize: '14px', color: colors.text.secondary }}>
            {filteredMembers.length} members found
          </p>
        </div>
      </div>

      <div>
        {filteredMembers.map(member => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};