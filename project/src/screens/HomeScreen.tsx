import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { OfficialLogo } from '../components/OfficialLogo';

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const { colors, isDarkMode, toggleDarkMode } = useTheme();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: colors.background }}>
      <div style={{ backgroundColor: isDarkMode ? colors.grey.dark : colors.black, padding: '40px 20px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
          <div style={{ marginRight: '8px' }}>
            <div style={{ transform: 'translateY(3px)' }}>
              <OfficialLogo size="medium" color="white" />
            </div>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: 'bold', color: colors.text.white, margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
            On Notice
          </h1>
        </div>
        <p style={{ fontSize: '16px', color: colors.text.white, lineHeight: '22px', opacity: 0.9, margin: 0 }}>
          Ensuring that members of Parliament always prioritise the interests of Australians when voting and debating.
        </p>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ marginBottom: '32px' }}>
          <button
            style={{
              background: 'linear-gradient(145deg, #10B981, #059669)',
              borderRadius: '16px',
              padding: '24px',
              width: '100%',
              marginBottom: '16px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: '0 8px 16px rgba(16, 185, 129, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
              transform: 'translateY(0)',
              transition: 'all 0.2s ease',
              fontFamily: 'Montserrat, Inter, sans-serif'
            }}
            onClick={() => navigate('/proximity-map')}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 4px 8px rgba(16, 185, 129, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(16, 185, 129, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(16, 185, 129, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '12px' }}>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="white" strokeWidth="1.5" fill="none"/>
              <circle cx="12" cy="10" r="3" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.white, margin: '0 0 4px 0' }}>
              Parliament and Judge Activities Relative to You
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.white, opacity: 0.8, margin: 0 }}>
              See nearby parliament and judge activities on GPS map
            </p>
          </button>
        </div>

        <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '12px', fontFamily: 'Crimson Text, serif' }}>
          Australian Parliament Directory
        </h2>
        <p style={{ fontSize: '16px', color: colors.text.secondary, lineHeight: '22px', marginBottom: '32px' }}>
          Access comprehensive information about your elected representatives. 
          Transparency and accountability are the foundations of democracy.
        </p>

        <div style={{ marginBottom: '16px' }}>
          <button
            style={{
              background: 'linear-gradient(145deg, #DC2626, #B91C1C)',
              borderRadius: '16px',
              padding: '24px',
              width: '100%',
              marginBottom: '16px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: '0 8px 16px rgba(220, 38, 38, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
              transform: 'translateY(0)',
              transition: 'all 0.2s ease',
              fontFamily: 'Montserrat, Inter, sans-serif'
            }}
            onClick={() => navigate('/members/House of Representatives')}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 4px 8px rgba(220, 38, 38, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(220, 38, 38, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(220, 38, 38, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '12px' }}>
              <rect x="2" y="18" width="20" height="2" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="4" y="8" width="2" height="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="8" y="8" width="2" height="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="12" y="8" width="2" height="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="16" y="8" width="2" height="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <polygon points="12,2 4,8 20,8" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="3" y="6" width="18" height="2" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.white, margin: '0 0 4px 0' }}>
              House of Representatives
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.white, opacity: 0.8, margin: 0 }}>
              Lower House • 151 Members
            </p>
          </button>

          <button
            style={{
              background: 'linear-gradient(145deg, #00CED1, #0891B2)',
              borderRadius: '16px',
              padding: '24px',
              width: '100%',
              marginBottom: '16px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: '0 8px 16px rgba(0, 206, 209, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
              transform: 'translateY(0)',
              transition: 'all 0.2s ease',
              fontFamily: 'Montserrat, Inter, sans-serif'
            }}
            onClick={() => navigate('/members/Senate')}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 206, 209, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 206, 209, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(0, 206, 209, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)';
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '12px' }}>
              <rect x="2" y="18" width="20" height="2" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="4" y="8" width="2" height="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="8" y="8" width="2" height="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="12" y="8" width="2" height="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="16" y="8" width="2" height="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <polygon points="12,2 4,8 20,8" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="3" y="6" width="18" height="2" stroke="white" strokeWidth="1.5" fill="none"/>
              <circle cx="12" cy="4" r="1" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.white, margin: '0 0 4px 0' }}>
              Senate
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.white, opacity: 0.8, margin: 0 }}>
              Upper House • 76 Senators
            </p>
          </button>

          <button
            style={{
              background: `
                linear-gradient(145deg, #1F2937, #111827),
                repeating-linear-gradient(
                  45deg,
                  transparent,
                  transparent 10px,
                  rgba(255, 255, 255, 0.1) 10px,
                  rgba(255, 255, 255, 0.1) 20px
                )
              `,
              borderRadius: '16px',
              padding: '24px',
              width: '100%',
              marginBottom: '16px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: '0 8px 16px rgba(31, 41, 55, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              transform: 'translateY(0)',
              transition: 'all 0.2s ease',
              fontFamily: 'Montserrat, Inter, sans-serif',
              position: 'relative',
              overflow: 'hidden'
            }}
            onClick={() => navigate('/judges')}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 4px 8px rgba(31, 41, 55, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(31, 41, 55, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(31, 41, 55, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '12px' }}>
              <rect x="10" y="4" width="4" height="12" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="6" y="2" width="12" height="4" rx="1" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="8" y="18" width="8" height="3" rx="1" stroke="white" strokeWidth="1.5" fill="none"/>
              <rect x="4" y="20" width="16" height="2" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.white, margin: '0 0 4px 0' }}>
              Judges
            </h3>
            <p style={{ fontSize: '14px', color: colors.text.white, opacity: 0.8, margin: 0 }}>
              High Court • Federal • State Courts
            </p>
          </button>
        </div>

        {/* Digital Archive and Political Memes - Side by Side */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
          <button
            style={{
              flex: 1,
              background: 'linear-gradient(145deg, #6B7280, #4B5563)',
              borderRadius: '0',
              padding: '16px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: '0 6px 12px rgba(107, 114, 128, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              transform: 'translateY(0)',
              transition: 'all 0.2s ease',
              fontFamily: 'Montserrat, Inter, sans-serif',
              clipPath: 'polygon(0% 0%, 85% 0%, 100% 15%, 100% 100%, 15% 100%, 0% 85%)',
              position: 'relative'
            }}
            onClick={() => navigate('/archive')}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 3px 6px rgba(107, 114, 128, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(107, 114, 128, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(107, 114, 128, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
          >
            {/* Book spine effect */}
            <div style={{
              position: 'absolute',
              left: '0',
              top: '0',
              bottom: '0',
              width: '4px',
              background: 'linear-gradient(to bottom, #374151, #1F2937)',
              zIndex: 1
            }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '6px' }}>
              <path d="M21 4H3C2.45 4 2 4.45 2 5V19C2 19.55 2.45 20 3 20H21C21.55 20 22 19.55 22 19V5C22 4.45 21.55 4 21 4ZM20 18H4V6H20V18ZM6 8H18V10H6V8ZM6 12H18V14H6V12ZM6 16H14V18H6V16Z" fill="white"/>
            </svg>
            <span style={{ fontSize: '12px', fontWeight: '600', color: colors.text.white }}>
              Digital Archive
            </span>
            </div>
          </button>
          <button
            style={{
              flex: 1,
              background: 'linear-gradient(145deg, #9CA3AF, #6B7280)',
              borderRadius: '12px',
              padding: '16px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: '0 6px 12px rgba(156, 163, 175, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              transform: 'translateY(0)',
              transition: 'all 0.2s ease',
              fontFamily: 'Montserrat, Inter, sans-serif'
            }}
            onClick={() => navigate('/political-memes')}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 3px 6px rgba(156, 163, 175, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(156, 163, 175, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(156, 163, 175, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '6px' }}>
              <path d="M9 2L7.17 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4H16.83L15 2H9ZM12 7C14.76 7 17 9.24 17 12S14.76 17 12 17 7 14.76 7 12 9.24 7 12 7ZM12 9C10.34 9 9 10.34 9 12S10.34 15 12 15 15 13.66 15 12 13.66 9 12 9Z" fill="white"/>
            </svg>
            <span style={{ fontSize: '12px', fontWeight: '600', color: colors.text.white }}>
              Political Memes
            </span>
          </button>
        </div>

        <div style={{ backgroundColor: colors.surface, borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: colors.text.primary, marginBottom: '16px' }}>
            How It Works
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
              View Archives
            </span>
          </div>
          <div style={{ marginBottom: '12px', display: 'flex', alignItems: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
              <rect x="4" y="8" width="16" height="10" rx="2" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <path d="M6 12H18" stroke={colors.text.secondary} strokeWidth="1.5"/>
              <path d="M8 10H16" stroke={colors.text.secondary} strokeWidth="1.5"/>
              <path d="M10 14H14" stroke={colors.text.secondary} strokeWidth="1.5"/>
              <text x="12" y="13" textAnchor="middle" fontSize="8" fill={colors.text.secondary} fontWeight="bold">ENTER</text>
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
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '40px' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
              <path d="M12 2L3 7V12C3 16.55 6.84 20.74 9.91 21.84C11.39 22.32 12.61 22.32 14.09 21.84C17.16 20.74 21 16.55 21 12V7L12 2Z" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              <path d="M9 12L11 14L15 10" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
            </svg>
            <span style={{ fontSize: '14px', color: colors.text.secondary }}>
              All information is verified before publication
            </span>
          </div>
          
          {/* Night Mode Toggle */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            marginTop: '16px',
            paddingTop: '16px',
            borderTop: `1px solid ${colors.grey.light}`
          }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
                <path d="M21 12.79A9 9 0 1 1 11.21 3A7 7 0 0 0 21 12.79Z" stroke={colors.text.secondary} strokeWidth="1.5" fill="none"/>
              </svg>
              <span style={{ fontSize: '14px', color: colors.text.secondary }}>
                Night Mode
              </span>
            </div>
            <button
              onClick={toggleDarkMode}
              style={{
                backgroundColor: isDarkMode ? colors.primary : colors.grey.light,
                border: 'none',
                borderRadius: '20px',
                width: '50px',
                height: '28px',
                position: 'relative',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              <div
                style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  backgroundColor: colors.white,
                  position: 'absolute',
                  top: '3px',
                  left: isDarkMode ? '25px' : '3px',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px'
                }}
              >
                {isDarkMode ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3A7 7 0 0 0 21 12.79Z" fill={colors.primary}/>
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="5" fill={colors.primary}/>
                    <path d="M12 1V3M12 21V23M4.22 4.22L5.64 5.64M18.36 18.36L19.78 19.78M1 12H3M21 12H23M4.22 19.78L5.64 18.36M18.36 5.64L19.78 4.22" stroke={colors.primary} strokeWidth="2"/>
                  </svg>
                )}
              </div>
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
          <button
            style={{
              flex: 1,
              background: 'linear-gradient(145deg, #4B5563, #374151)',
              borderRadius: '12px',
              padding: '16px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: '0 6px 12px rgba(75, 85, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              transform: 'translateY(0)',
              transition: 'all 0.2s ease',
              fontFamily: 'Montserrat, Inter, sans-serif'
            }}
            onClick={() => navigate('/about')}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 3px 6px rgba(75, 85, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(75, 85, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(75, 85, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '8px' }}>
              <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="1.5" fill="none"/>
              <path d="M12 16v-4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M12 8h.01" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: '600', color: colors.text.white }}>
              About Us
            </span>
          </button>
          <button
            style={{
              flex: 1,
              background: 'linear-gradient(145deg, #4B5563, #374151)',
              borderRadius: '12px',
              padding: '16px',
              border: 'none',
              cursor: 'pointer',
              textAlign: 'center',
              boxShadow: '0 6px 12px rgba(75, 85, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              transform: 'translateY(0)',
              transition: 'all 0.2s ease',
              fontFamily: 'Montserrat, Inter, sans-serif'
            }}
            onClick={() => navigate('/admin')}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'translateY(2px)';
              e.currentTarget.style.boxShadow = '0 3px 6px rgba(75, 85, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(75, 85, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 6px 12px rgba(75, 85, 99, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginBottom: '8px' }}>
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <span style={{ fontSize: '14px', fontWeight: '600', color: colors.text.white }}>
              Admin
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};