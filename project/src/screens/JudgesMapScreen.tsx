import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Colors } from '../constants/colors';

const states = [
  { code: 'NSW', name: 'New South Wales', x: '75%', y: '60%' },
  { code: 'VIC', name: 'Victoria', x: '70%', y: '75%' },
  { code: 'QLD', name: 'Queensland', x: '75%', y: '35%' },
  { code: 'WA', name: 'Western Australia', x: '25%', y: '45%' },
  { code: 'SA', name: 'South Australia', x: '55%', y: '65%' },
  { code: 'TAS', name: 'Tasmania', x: '70%', y: '85%' },
  { code: 'NT', name: 'Northern Territory', x: '55%', y: '25%' },
  { code: 'ACT', name: 'Australian Capital Territory', x: '78%', y: '65%' }
];

export const JudgesMapScreen: React.FC = () => {
  const navigate = useNavigate();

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
          onClick={() => navigate('/')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: Colors.text.primary, margin: 0 }}>
          Australian Judges Directory
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>⚖️</div>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 8px 0' }}>
            Select Your State or Territory
          </h2>
          <p style={{ fontSize: '16px', color: Colors.text.secondary, margin: 0, lineHeight: '22px' }}>
            Choose your state to view judges from the High Court, Federal Court, and State Supreme Courts.
          </p>
        </div>

        {/* State List */}
        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
            {states.map(state => (
              <button
                key={state.code}
                style={{
                  backgroundColor: '#DC2626',
                  color: Colors.text.white,
                  border: 'none',
                  borderRadius: '8px',
                  padding: '12px 16px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'background-color 0.2s ease'
                }}
                onClick={() => navigate(`/judges/${state.code}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#B91C1C';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#DC2626';
                }}
              >
                <div style={{ fontWeight: 'bold', marginBottom: '2px' }}>{state.code}</div>
                <div style={{ fontSize: '12px', opacity: 0.9 }}>{state.name}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};