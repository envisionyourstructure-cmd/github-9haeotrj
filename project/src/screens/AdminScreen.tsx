import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PARLIAMENT_MEMBERS } from '../data/parliamentMembers';
import { Colors } from '../constants/colors';

export const AdminScreen: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMember, setSelectedMember] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [newInformation, setNewInformation] = useState('');
  const [pendingTips] = useState([
    {
      id: '1',
      memberName: 'Anthony Albanese',
      category: 'Local Hangouts',
      information: 'Frequently seen at Marrickville Metro shopping center',
      submittedAt: '2025-01-03',
      status: 'pending'
    },
    {
      id: '2',
      memberName: 'Peter Dutton',
      category: 'Investment Properties',
      information: 'Owns rental properties in Brisbane suburbs',
      submittedAt: '2025-01-02',
      status: 'pending'
    }
  ]);

  const handleApproveInformation = () => {
    if (!selectedMember || !selectedCategory || !newInformation.trim()) {
      alert('Please fill in all fields');
      return;
    }
    
    alert(`Information approved and added for ${selectedMember}`);
    setSelectedMember('');
    setSelectedCategory('');
    setNewInformation('');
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
            cursor: 'pointer',
            fontFamily: 'Montserrat, Inter, sans-serif'
          }}
          onClick={() => navigate('/')}
        >
          ←
        </button>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: Colors.text.primary, margin: 0, fontFamily: 'Montserrat, Inter, sans-serif' }}>
          Admin Dashboard
        </h1>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '16px' }}>
            🔐 Admin Access Required
          </h2>
          <p style={{ fontSize: '14px', color: Colors.text.secondary, marginBottom: '16px' }}>
            This is the backend administration panel for managing member information and reviewing submitted tips.
          </p>
          <div style={{ backgroundColor: Colors.grey.light, padding: '12px', borderRadius: '8px' }}>
            <p style={{ fontSize: '12px', color: Colors.text.secondary, margin: 0 }}>
              <strong>Note:</strong> In a production environment, this would require secure authentication and proper access controls.
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '16px' }}>
            📝 Pending Information Tips ({pendingTips.length})
          </h3>
          {pendingTips.map(tip => (
            <div key={tip.id} style={{
              border: `1px solid ${Colors.grey.light}`,
              borderRadius: '8px',
              padding: '16px',
              marginBottom: '12px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: 'bold', color: Colors.text.primary, margin: '0 0 4px 0' }}>
                    {tip.memberName} - {tip.category}
                  </h4>
                  <p style={{ fontSize: '12px', color: Colors.text.light, margin: 0 }}>
                    Submitted: {tip.submittedAt}
                  </p>
                </div>
                <span style={{
                  backgroundColor: Colors.primary,
                  color: Colors.text.white,
                  padding: '4px 8px',
                  borderRadius: '12px',
                  fontSize: '10px',
                  fontWeight: '500'
                }}>
                  {tip.status.toUpperCase()}
                </span>
              </div>
              <p style={{ fontSize: '14px', color: Colors.text.secondary, marginBottom: '12px' }}>
                {tip.information}
              </p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{
                  backgroundColor: Colors.primary,
                  color: Colors.text.white,
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}>
                  ✅ Approve
                </button>
                <button style={{
                  backgroundColor: Colors.grey.medium,
                  color: Colors.text.white,
                  border: 'none',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer'
                }}>
                  ❌ Reject
                </button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: Colors.surface, borderRadius: '12px', padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', color: Colors.text.primary, marginBottom: '16px' }}>
            ➕ Add New Information
          </h3>
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: Colors.text.primary, display: 'block', marginBottom: '8px' }}>
              Select Member:
            </label>
            <select
              value={selectedMember}
              onChange={(e) => setSelectedMember(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                border: `1px solid ${Colors.grey.light}`,
                borderRadius: '8px',
                fontSize: '14px'
              }}
            >
              <option value="">Choose a member...</option>
              {PARLIAMENT_MEMBERS.map(member => (
                <option key={member.id} value={member.name}>
                  {member.name} ({member.party})
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: Colors.text.primary, display: 'block', marginBottom: '8px' }}>
              Information Category:
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                border: `1px solid ${Colors.grey.light}`,
                borderRadius: '8px',
                fontSize: '14px'
              }}
            >
              <option value="">Choose a category...</option>
              <option value="Home Address">Home Address</option>
              <option value="Investment Properties">Investment Properties</option>
              <option value="Business Ventures">Business Ventures</option>
              <option value="Local Hangouts">Local Hangouts</option>
              <option value="Holiday Favourites">Holiday Favourites</option>
              <option value="Family Members">Family Members</option>
              <option value="Other Information">Other Information</option>
            </select>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '14px', fontWeight: '500', color: Colors.text.primary, display: 'block', marginBottom: '8px' }}>
              Information Details:
            </label>
            <textarea
              value={newInformation}
              onChange={(e) => setNewInformation(e.target.value)}
              placeholder="Enter the verified information..."
              style={{
                width: '100%',
                minHeight: '100px',
                padding: '12px',
                border: `1px solid ${Colors.grey.light}`,
                borderRadius: '8px',
                fontSize: '14px',
                resize: 'vertical'
              }}
            />
          </div>

          <button
            onClick={handleApproveInformation}
            style={{
              backgroundColor: Colors.primary,
              color: Colors.text.white,
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            Add Information
          </button>
        </div>
      </div>
    </div>
  );
};