import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Colors } from '../constants/colors';
import { OfficialLogo } from '../components/OfficialLogo';

export const AboutScreen: React.FC = () => {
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
          About Us
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'center' }}>
              <OfficialLogo size="large" color="#00CED1" />
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 8px 0' }}>
              On Notice
            </h2>
            <p style={{ fontSize: '16px', color: Colors.text.secondary, margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Australian Parliament Transparency Platform
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            🎯 Our Mission
          </h3>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '22px', marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            Elected public officials have very little 'skin in the game' when it comes to their work. On Notice provides information on elected public servants so they don't lose touch with their electorate.
          </p>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '22px', marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            On Notice aims at reconnecting public officials with the general public, establishing a more united Australia, and keeping elected officials motivated to do a great job for Australians.
          </p>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '22px', marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            At On Notice we recognise being a politician shouldn't be an easy job. As these roles are paid well over the minimum wage, On Notice and Australians expect politicians to do much more than the minimum.
          </p>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '22px', marginBottom: '0', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            On Notice offers Australians quick access to public information on elected Parliament official and high-ranking Australian Judges in an organised app. We hope this offers a modern pathway for Australians to connect with their officials, allowing Australians a greater opportunity to inconvenience the daily lives of elected Parliament Officials and high-ranking judges when they continuously make blunders and bungles. On Notice does not encourage any harm or damages to the elected officials and judges published.
          </p>
        </div>

        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            📊 What We Do
          </h3>
          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '600', color: Colors.primary, margin: '0 0 4px 0', fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Comprehensive Directory
            </h4>
            <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px', margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Complete profiles of all House of Representatives and Senate members, including contact information, 
              party affiliations, and electoral details.
            </p>
          </div>
          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '600', color: Colors.primary, margin: '0 0 4px 0', fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Verified Information
            </h4>
            <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px', margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
              All submitted information goes through a rigorous verification process to ensure accuracy 
              and reliability before publication.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: '600', color: Colors.primary, margin: '0 0 4px 0', fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Community Contributions
            </h4>
            <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px', margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Citizens can contribute verified information to help build a more complete picture of their representatives.
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            📋 Information Categories
          </h3>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px', marginBottom: '12px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            We track various aspects of our representatives' public and professional lives:
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '8px' }}>
            {[
              'Home Address', 'Investment Properties', 'Business Ventures', 'Local Hangouts',
              'Holiday Favourites', 'Family Members', 'Clubs & Organisations', 'Business Addresses',
              'Future Ventures', 'Other Information'
            ].map(category => (
              <div key={category} style={{
                backgroundColor: Colors.grey.light,
                padding: '8px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                color: Colors.text.secondary,
                textAlign: 'center',
                fontFamily: 'Montserrat, Inter, sans-serif'
              }}>
                {category}
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            ✅ Our Commitment
          </h3>
          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '600', color: Colors.secondary, margin: '0 0 4px 0', fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Accuracy First
            </h4>
            <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px', margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Every piece of information is thoroughly verified before publication to maintain the highest standards of accuracy.
            </p>
          </div>
          <div style={{ marginBottom: '12px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '600', color: Colors.secondary, margin: '0 0 4px 0', fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Non-Partisan Approach
            </h4>
            <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px', margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
              We maintain strict political neutrality, focusing on facts and transparency regardless of party affiliation.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: '600', color: Colors.secondary, margin: '0 0 4px 0', fontFamily: 'Montserrat, Inter, sans-serif' }}>
              Public Interest
            </h4>
            <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px', margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
              All our efforts are directed toward serving the public interest and strengthening democratic accountability.
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '16px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            📧 Contact Us
          </h3>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, lineHeight: '20px', marginBottom: '12px', fontFamily: 'Montserrat, Inter, sans-serif' }}>
            Have questions, suggestions, or verified information to contribute? We'd love to hear from you.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ marginRight: '12px', fontSize: '16px' }}>✉️</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ marginRight: '12px' }}>
              <rect x="2" y="4" width="20" height="16" rx="2" stroke={Colors.primary} strokeWidth="1.5" fill="none"/>
              <path d="M2 6l10 7L22 6" stroke={Colors.primary} strokeWidth="1.5"/>
            </svg>
            <span style={{ fontSize: '14px', color: Colors.primary, fontFamily: 'Montserrat, Inter, sans-serif' }}>admin@onnotice.app</span>
          </div>
          <p style={{ fontSize: '12px', color: Colors.text.light, lineHeight: '16px', margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
            We typically respond to inquiries within 24-48 hours.
          </p>
        </div>
      </div>
    </div>
  );
};