import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PARLIAMENT_MEMBERS } from '../data/parliamentMembers';
import { ParliamentMember, MemberDetails } from '../types';
import { InformationMeter } from '../components/InformationMeter';
import { calculateInformationLevel } from '../utils/informationLevel';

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

export const MembersListScreen: React.FC = () => {
  const { house } = useParams<{ house: string }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedState, setSelectedState] = useState<string | null>(null);

  const filteredMembers = useMemo(() => {
    let members = PARLIAMENT_MEMBERS.filter(member => member.house === house);

    if (searchQuery) {
      members = members.filter(member =>
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.party.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.electorate.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedState) {
      members = members.filter(member => member.state === selectedState);
    }

    return members.sort((a, b) => a.name.localeCompare(b.name));
  }, [house, searchQuery, selectedState]);

  const states = useMemo(() => {
    const stateSet = new Set(PARLIAMENT_MEMBERS.filter(m => m.house === house).map(m => m.state));
    return Array.from(stateSet).sort();
  }, [house]);

  // Get member details - in real app this would come from API
  const getMemberDetails = (): MemberDetails => {
    // For now, return empty details since no information has been added yet
    return {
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
  };

  const MemberCard: React.FC<{ member: ParliamentMember }> = ({ member }) => (
    <div
      style={{
        backgroundColor: Colors.surface,
        borderRadius: '12px',
        margin: '8px 16px',
        padding: '16px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center'
      }}
      onClick={() => navigate(`/member/${member.id}`)}
    >
      <div
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '30px',
          backgroundColor: Colors.primary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '16px'
        }}
      >
        <span style={{ color: Colors.text.white, fontSize: '18px', fontWeight: 'bold' }}>
          {member.name.split(' ').map(n => n[0]).join('')}
        </span>
      </div>
      
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 4px 0' }}>
          {member.name}
        </h3>
        {member.position && (
          <p style={{ fontSize: '12px', color: Colors.primary, fontWeight: '600', margin: '0 0 2px 0' }}>
            {member.position}
          </p>
        )}
        <p style={{ fontSize: '14px', color: Colors.secondary, margin: '0 0 2px 0' }}>
          {member.party}
        </p>
        <p style={{ fontSize: '14px', color: Colors.text.secondary, margin: '0 0 2px 0' }}>
          {member.electorate}, {member.state}
        </p>
        <p style={{ fontSize: '12px', color: Colors.text.light, margin: 0 }}>
          {member.house}
        </p>
        <div style={{ marginTop: '8px' }}>
          <InformationMeter level={calculateInformationLevel(getMemberDetails())} size="small" />
        </div>
      </div>
    </div>
  );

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
          onClick={() => navigate('/')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: Colors.text.primary, margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
          {house}
        </h1>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        backgroundColor: Colors.surface,
        margin: '16px',
        borderRadius: '12px',
        padding: '12px 16px'
      }}>
        <span style={{ marginRight: '12px', fontSize: '20px' }}>🔍</span>
        <input
          style={{
            flex: 1,
            fontSize: '16px',
            border: 'none',
            outline: 'none',
            backgroundColor: 'transparent'
          }}
          placeholder="Search by name, party, or electorate..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', padding: '0 16px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <button
          style={{
            padding: '8px 16px',
            borderRadius: '20px',
            backgroundColor: !selectedState ? Colors.primary : Colors.grey.light,
            color: !selectedState ? Colors.text.white : Colors.text.secondary,
            border: 'none',
            marginRight: '8px',
            marginBottom: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
          onClick={() => setSelectedState(null)}
        >
          All
        </button>
        {states.map(state => (
          <button
            key={state}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              backgroundColor: selectedState === state ? Colors.primary : Colors.grey.light,
              color: selectedState === state ? Colors.text.white : Colors.text.secondary,
              border: 'none',
              marginRight: '8px',
              marginBottom: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
            onClick={() => setSelectedState(selectedState === state ? null : state)}
          >
            {state}
          </button>
        ))}
      </div>

      <p style={{ fontSize: '14px', color: Colors.text.light, margin: '0 16px 8px 16px' }}>
        {filteredMembers.length} member{filteredMembers.length !== 1 ? 's' : ''} found
      </p>

      <div>
        {filteredMembers.map(member => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
};