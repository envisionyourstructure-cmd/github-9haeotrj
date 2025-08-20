import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { JUDGES } from '../data/judges.ts';

const JudgeCard: React.FC<{ judge: any }> = ({ judge }) => {
  const navigate = useNavigate();
  const { colors } = useTheme();

  return (
    <div
      onClick={() => navigate(`/judge/${judge.id}`)}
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
          backgroundColor: colors.primary,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginRight: '12px',
          fontSize: '20px',
          color: colors.text.white
        }}>
          ⚖️
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 4px 0' }}>
            {judge.name}
          </h3>
          <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 4px 0' }}>
            {judge.court}
          </p>
          <p style={{ fontSize: '12px', color: colors.text.light, margin: 0 }}>
            Appointed: {judge.appointedDate}
          </p>
        </div>
        <div style={{ fontSize: '16px', color: colors.text.light }}>
          →
        </div>
      </div>
    </div>
  );
};

export const JudgesListScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredJudges = JUDGES.filter(judge =>
    judge.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    judge.court.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          Australian Judges
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Search judges..."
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
            {filteredJudges.length} judges found
          </p>
        </div>
      </div>

      <div>
        {filteredJudges.map(judge => (
          <JudgeCard key={judge.id} judge={judge} />
        ))}
      </div>

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};