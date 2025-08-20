import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { JUDGES } from '../data/judges.ts';
import { InformationSection } from '../components/InformationSection';
import { INFORMATION_CATEGORIES } from '../constants/informationCategories.ts';

export const JudgeDetailScreen: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { colors } = useTheme();

  const judge = JUDGES.find(j => j.id === id);

  if (!judge) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: colors.background, padding: '20px' }}>
        <div style={{ textAlign: 'center', marginTop: '100px' }}>
          <h2 style={{ color: colors.text.primary }}>Judge not found</h2>
          <button onClick={() => navigate('/judges')} style={{ marginTop: '20px', padding: '10px 20px' }}>
            Back to Judges
          </button>
        </div>
      </div>
    );
  }

  // Mock detailed information for the judge
  const judgeDetails = {
    personalBackground: [
      { label: 'Education', value: 'University of Melbourne (LLB), Harvard Law School (LLM)' },
      { label: 'Previous Roles', value: 'Federal Court Judge (2015-2020), Senior Counsel' },
      { label: 'Specializations', value: 'Constitutional Law, Administrative Law' }
    ],
    financialInterests: [
      { label: 'Investment Portfolio', value: 'Diversified index funds, government bonds' },
      { label: 'Property Holdings', value: 'Primary residence (Melbourne), investment property' },
      { label: 'Declared Interests', value: 'Board member - Legal Aid Foundation' }
    ],
    publicStatements: [
      { label: 'Recent Speeches', value: 'Constitutional interpretation in digital age (2024)' },
      { label: 'Published Works', value: 'Administrative Law Review articles (2020-2024)' },
      { label: 'Media Appearances', value: 'ABC Law Report (quarterly appearances)' }
    ],
    politicalConnections: [
      { label: 'Appointing Government', value: 'Coalition Government (2020)' },
      { label: 'Confirmation Process', value: 'Senate confirmation - unanimous approval' },
      { label: 'Previous Political Roles', value: 'None declared' }
    ],
    businessInterests: [
      { label: 'Current Directorships', value: 'None' },
      { label: 'Previous Business Roles', value: 'Partner at Melbourne Chambers (2010-2015)' },
      { label: 'Consulting Work', value: 'Legal advisory - pro bono only' }
    ],
    familyConnections: [
      { label: 'Spouse Occupation', value: 'University Professor (Law)' },
      { label: 'Family Business Interests', value: 'None declared' },
      { label: 'Potential Conflicts', value: 'None identified' }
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
          onClick={() => navigate('/judges')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: 0 }}>
          {judge.name}
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        {/* Judge Header */}
        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: colors.primary,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '16px',
              fontSize: '24px',
              color: colors.text.white
            }}>
              ⚖️
            </div>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 4px 0' }}>
                {judge.name}
              </h2>
              <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 4px 0' }}>
                {judge.court}
              </p>
              <p style={{ fontSize: '12px', color: colors.text.light, margin: 0 }}>
                Appointed: {judge.appointedDate}
              </p>
            </div>
          </div>
        </div>

        
        {INFORMATION_CATEGORIES.map(category => (
          <InformationSection
            key={category.key}
            category={category}
            data={judgeDetails[category.key]}
            memberName={judge.name}
          />
        ))}
      </div>

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};