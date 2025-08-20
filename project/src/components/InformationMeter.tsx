import React from 'react';
import { Colors } from '../constants/colors';

interface InformationMeterProps {
  level: 'none' | 'low' | 'medium' | 'high' | 'saturated';
  size?: 'small' | 'medium';
}

export const InformationMeter: React.FC<InformationMeterProps> = ({ 
  level, 
  size = 'medium' 
}) => {
  const getMeterColor = () => {
    switch (level) {
      case 'none':
        return '#22C55E'; // Green - not much info
      case 'low':
        return '#EAB308'; // Yellow - little info
      case 'medium':
        return '#F97316'; // Orange - moderate info
      case 'high':
        return '#EF4444'; // Red - lots of info
      case 'saturated':
        return '#1F2937'; // Black - saturated with info
      default:
        return '#22C55E';
    }
  };

  const getMeterWidth = () => {
    switch (level) {
      case 'none':
        return '20%';
      case 'low':
        return '40%';
      case 'medium':
        return '60%';
      case 'high':
        return '80%';
      case 'saturated':
        return '100%';
      default:
        return '20%';
    }
  };

  const getMeterLabel = () => {
    switch (level) {
      case 'none':
        return 'Minimal Info';
      case 'low':
        return 'Some Info';
      case 'medium':
        return 'Good Info';
      case 'high':
        return 'Rich Info';
      case 'saturated':
        return 'Full Profile';
      default:
        return 'Minimal Info';
    }
  };

  const containerHeight = size === 'small' ? '6px' : '8px';
  const containerWidth = size === 'small' ? '60px' : '80px';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <div
        style={{
          width: containerWidth,
          height: containerHeight,
          backgroundColor: '#E5E7EB',
          borderRadius: '4px',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <div
          style={{
            width: getMeterWidth(),
            height: '100%',
            backgroundColor: getMeterColor(),
            borderRadius: '4px',
            transition: 'all 0.3s ease'
          }}
        />
      </div>
      {size === 'medium' && (
        <span style={{
          fontSize: '10px',
          color: Colors.text.light,
          fontWeight: '500',
          minWidth: '60px'
        }}>
          {getMeterLabel()}
        </span>
      )}
    </div>
  );
};