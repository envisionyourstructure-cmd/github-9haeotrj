import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AUSTRALIAN_JUDGES } from '../data/judges';
import { Judge, JudgeDetails } from '../types';
import { Colors } from '../constants/colors';
import { InformationMeter } from '../components/InformationMeter';
import { calculateInformationLevel } from '../utils/informationLevel';

export const JudgesListScreen: React.FC = () => {
  const { state } = useParams<{ state: string }>();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourt, setSelectedCourt] = useState<string | null>(null);

  const stateNames: { [key: string]: string } = {
    'NSW': 'New South Wales',
    'VIC': 'Victoria',
    'QLD': 'Queensland',
    'WA': 'Western Australia',
    'SA': 'South Australia',
    'TAS': 'Tasmania',
    'NT': 'Northern Territory',
    'ACT': 'Australian Capital Territory'
  };

  const filteredJudges = useMemo(() => {
    let judges = AUSTRALIAN_JUDGES.filter(judge => judge.state === state);

    if (searchQuery) {
      judges = judges.filter(judge =>
        judge.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        judge.court.toLowerCase().includes(searchQuery.toLowerCase()) ||
        judge.position.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCourt) {
      judges = judges.filter(judge => judge.court === selectedCourt);
    }

    return judges.sort((a, b) => a.name.localeCompare(b.name));
  }, [state, searchQuery, selectedCourt]);

  const courts = useMemo(() => {
    const courtSet = new Set(AUSTRALIAN_JUDGES.filter(j => j.state === state).map(j => j.court));
    return Array.from(courtSet).sort();
  }, [state]);

  // Get judge details - in real app this would come from API
  const getJudgeDetails = (): JudgeDetails => {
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

  const JudgeCard: React.FC<{ judge: Judge }> = ({ judge }) => (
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
      onClick={() => navigate(`/judge/${judge.id}`)}
    >
      <div
        style={{
          width: '60px',
          height: '60px',
          borderRadius: '30px',
          backgroundColor: '#DC2626',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '16px'
        }}
      >
        <span style={{ color: Colors.text.white, fontSize: '18px', fontWeight: 'bold' }}>
          {judge.name.split(' ').map(n => n[0]).join('')}
        </span>
      </div>
      
      <div style={{ flex: 1 }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 4px 0' }}>
          {judge.name}
        </h3>
        <p style={{ fontSize: '14px', color: '#DC2626', fontWeight: '600', margin: '0 0 2px 0' }}>
          {judge.position}
        </p>
        <p style={{ fontSize: '14px', color: Colors.text.secondary, margin: '0 0 2px 0' }}>
          {judge.court}
        </p>
        {judge.appointedBy && (
          <p style={{ fontSize: '12px', color: Colors.text.light, margin: 0 }}>
            Appointed by {judge.appointedBy} ({judge.appointedDate})
          </p>
        )}
        <div style={{ marginTop: '8px' }}>
          <InformationMeter level={calculateInformationLevel(getJudgeDetails())} size="small" />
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
            cursor: 'pointer'
          }}
          onClick={() => navigate('/judges')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: Colors.text.primary, margin: 0 }}>
          {stateNames[state || '']} Judges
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
          placeholder="Search by name, court, or position..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', padding: '0 16px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <button
          style={{
            padding: '8px 16px',
            borderRadius: '20px',
            backgroundColor: !selectedCourt ? '#DC2626' : Colors.grey.light,
            color: !selectedCourt ? Colors.text.white : Colors.text.secondary,
            border: 'none',
            marginRight: '8px',
            marginBottom: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
          onClick={() => setSelectedCourt(null)}
        >
          All Courts
        </button>
        {courts.map(court => (
          <button
            key={court}
            style={{
              padding: '8px 16px',
              borderRadius: '20px',
              backgroundColor: selectedCourt === court ? '#DC2626' : Colors.grey.light,
              color: selectedCourt === court ? Colors.text.white : Colors.text.secondary,
              border: 'none',
              marginRight: '8px',
              marginBottom: '8px',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
            onClick={() => setSelectedCourt(selectedCourt === court ? null : court)}
          >
            {court.replace(/^(.*) (Supreme Court|Court of Australia|Court)$/, '$2')}
          </button>
        ))}
      </div>

      <p style={{ fontSize: '14px', color: Colors.text.light, margin: '0 16px 8px 16px' }}>
        {filteredJudges.length} judge{filteredJudges.length !== 1 ? 's' : ''} found
      </p>

      <div>
        {filteredJudges.map(judge => (
          <JudgeCard key={judge.id} judge={judge} />
        ))}
      </div>
    </div>
  );
};