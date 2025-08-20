import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { OfficialLogo } from '../components/OfficialLogo';

export const AboutScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors } = useTheme();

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
          About On Notice
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{ marginBottom: '16px' }}>
            <OfficialLogo size="large" color={colors.primary} />
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: colors.text.primary, margin: '0 0 8px 0', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            On Notice
          </h2>
          <p style={{ fontSize: '16px', color: colors.text.secondary, margin: 0 }}>
            Transparency in Australian Democracy
          </p>
        </div>

        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            📋 How It Works
          </h3>
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
              <path d="M12 2C13.1 2 14 2.9 14 4V5H18C18.55 5 19 5.45 19 6S18.55 7 18 7H6C5.45 7 5 6.55 5 6S5.45 5 6 5H10V4C10 2.9 10.9 2 12 2ZM6 9H18V20C18 21.1 17.1 22 16 22H8C6.9 22 6 21.1 6 20V9ZM8 11V18H10V11H8ZM12 11V18H14V11H12Z" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <circle cx="16" cy="4" r="2" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <path d="M14 6L18 10" stroke={colors.text.secondary} strokeWidth="1.5"/>
            </svg>
            <span style={{ fontSize: '14px', color: colors.text.secondary }}>
              Browse House of Parliament, Senate, and High Profile representatives
            </span>
          </div>
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
              <rect x="3" y="4" width="18" height="16" rx="2" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <rect x="5" y="6" width="14" height="3" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <rect x="5" y="11" width="14" height="3" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <rect x="5" y="16" width="10" height="2" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
            </svg>
            <span style={{ fontSize: '14px', color: colors.text.secondary }}>
              View Archives and join live Chvader discussions
            </span>
          </div>
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
              <rect x="4" y="8" width="16" height="10" rx="2" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <path d="M6 12H18" stroke={colors.text.secondary} strokeWidth="1.5"/>
              <path d="M8 10H16" stroke={colors.text.secondary} strokeWidth="1.5"/>
              <path d="M10 14H14" stroke={colors.text.secondary} strokeWidth="1.5"/>
            </svg>
            <span style={{ fontSize: '14px', color: colors.text.secondary }}>
              Submit information to be verified via tips
            </span>
          </div>
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
              <rect x="2" y="6" width="20" height="12" rx="2" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <circle cx="12" cy="12" r="3" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <path d="M7 6L8.5 4H15.5L17 6" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <circle cx="18" cy="8" r="1" fill={colors.text.secondary}/>
            </svg>
            <span style={{ fontSize: '14px', color: colors.text.secondary }}>
              View or submit political memes
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '20px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
              <path d="M12 2L3 7V12C3 16.55 6.84 20.74 9.91 21.84C11.39 22.32 12.61 22.32 14.09 21.84C17.16 20.74 21 16.55 21 12V7L12 2Z" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <path d="M9 12L11 14L15 10" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
            </svg>
            <span style={{ fontSize: '14px', color: colors.text.secondary }}>
              All information is verified before publication
            </span>
          </div>
        </div>

        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            📊 What We Do
          </h3>
          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '600', color: colors.text.primary, margin: '0 0 8px 0' }}>
              🏛️ Parliament Tracking
            </h4>
            <p style={{ fontSize: '14px', color: colors.text.secondary, margin: 0, lineHeight: '20px' }}>
              We monitor and document the activities, voting records, and public statements of all Australian Parliament members across both the House of Representatives and Senate.
            </p>
          </div>
          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '600', color: colors.text.primary, margin: '0 0 8px 0' }}>
              ⚖️ Judicial Oversight
            </h4>
            <p style={{ fontSize: '14px', color: colors.text.secondary, margin: 0, lineHeight: '20px' }}>
              Our platform tracks High Court justices and other significant judicial figures, providing transparency in Australia's legal system.
            </p>
          </div>
          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '16px', fontWeight: '600', color: colors.text.primary, margin: '0 0 8px 0' }}>
              📍 Location Intelligence
            </h4>
            <p style={{ fontSize: '14px', color: colors.text.secondary, margin: 0, lineHeight: '20px' }}>
              Using verified public information, we map the activities and locations of public figures to provide geographical context to political engagement.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: '600', color: colors.text.primary, margin: '0 0 8px 0' }}>
              💬 Community Engagement
            </h4>
            <p style={{ fontSize: '14px', color: colors.text.secondary, margin: 0, lineHeight: '20px' }}>
              Through our Chvader live chat system, Australians can engage in real-time political discussions and share verified information about their representatives.
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            🎯 Our Mission
          </h3>
          <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '22px', marginBottom: '16px' }}>
            On Notice exists to enhance democratic transparency in Australia. We believe that informed citizens make better democratic decisions, and that public figures should be accountable to the people they serve.
          </p>
          <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '22px', marginBottom: '16px' }}>
            Our platform aggregates publicly available information about Australian political and judicial figures, making it easily accessible and searchable for everyday Australians.
          </p>
          <p style={{ fontSize: '14px', color: colors.text.secondary, lineHeight: '22px' }}>
            We are committed to accuracy, verification, and providing a platform for constructive political discourse.
          </p>
        </div>

        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            📞 Contact & Support
          </h3>
          <div style={{ marginBottom: '12px' }}>
            <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 8px 0' }}>
              <strong>Email:</strong> info@onnotice.com.au
            </p>
            <p style={{ fontSize: '14px', color: colors.text.secondary, margin: '0 0 8px 0' }}>
              <strong>Support:</strong> support@onnotice.com.au
            </p>
            <p style={{ fontSize: '14px', color: colors.text.secondary, margin: 0 }}>
              <strong>Tips & Information:</strong> tips@onnotice.com.au
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Spacer */}
      <div style={{ height: '80px' }} />
    </div>
  );
};