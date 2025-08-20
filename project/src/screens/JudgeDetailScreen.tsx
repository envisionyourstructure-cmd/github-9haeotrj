import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AUSTRALIAN_JUDGES } from '../data/judges';
import { INFORMATION_CATEGORIES } from '../constants/informationCategories';
import { JudgeDetails } from '../types';
import { InformationSection } from '../components/InformationSection';
import { Colors } from '../constants/colors';

export const JudgeDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const judge = AUSTRALIAN_JUDGES.find(j => j.id === id);

  if (!judge) {
    return <div>Judge not found</div>;
  }

  // Sample data - in a real app this would come from an API
  const judgeDetails: JudgeDetails = {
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
          onClick={() => navigate(-1)}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: Colors.text.primary, margin: 0 }}>
          Judge Details
        </h1>
      </div>

      <div style={{ backgroundColor: Colors.surface, padding: '20px', display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '40px',
            backgroundColor: '#DC2626',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '20px'
          }}
        >
          <span style={{ color: Colors.text.white, fontSize: '24px', fontWeight: 'bold' }}>
            {judge.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 4px 0' }}>
            {judge.name}
          </h2>
          <p style={{ fontSize: '16px', color: '#DC2626', fontWeight: '600', margin: '0 0 4px 0' }}>
            {judge.position}
          </p>
          <p style={{ fontSize: '16px', color: Colors.secondary, margin: '0 0 4px 0' }}>
            {judge.court}
          </p>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, margin: '0 0 2px 0' }}>
            {judge.state}
          </p>
          {judge.appointedBy && (
            <p style={{ fontSize: '14px', color: Colors.text.light, margin: 0 }}>
              Appointed by {judge.appointedBy} in {judge.appointedDate}
            </p>
          )}
        </div>
      </div>

      {judge.email && (
        <div style={{ backgroundColor: Colors.surface, margin: '0 16px 16px 16px', borderRadius: '12px', padding: '16px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 12px 0' }}>
            Court Information
          </h3>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ marginRight: '12px', fontSize: '20px' }}>📧</span>
            <span style={{ fontSize: '14px', color: Colors.text.secondary }}>{judge.email}</span>
          </div>
          {judge.previousRole && (
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ marginRight: '12px', fontSize: '20px' }}>📋</span>
              <span style={{ fontSize: '14px', color: Colors.text.secondary }}>
                Previous Role: {judge.previousRole}
              </span>
            </div>
          )}
        </div>
      )}

      <div style={{ padding: '0 16px' }}>
        <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 12px 0' }}>
          Detailed Information
        </h3>
        <p style={{ fontSize: '14px', color: Colors.text.secondary, margin: '0 0 16px 0', lineHeight: '20px' }}>
          Help improve judicial transparency by submitting verified information about our judges.
        </p>
        
        {INFORMATION_CATEGORIES.map(category => (
          <InformationSection
            key={category.key}
            category={category}
            data={judgeDetails[category.key]}
            memberName={judge.name}
          />
        ))}
      </div>
    </div>
  );
};