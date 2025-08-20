import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface InformationItem {
  label: string;
  value: string;
}

interface InformationSectionProps {
  category: {
    key: string;
    title: string;
    icon: string;
    description: string;
  };
  data: InformationItem[];
  memberName: string;
}

export const InformationSection: React.FC<InformationSectionProps> = ({ 
  category, 
  data, 
  memberName 
}) => {
  const { colors } = useTheme();

  return (
    <div style={{ 
      backgroundColor: colors.surface, 
      borderRadius: '12px', 
      padding: '20px', 
      marginBottom: '20px' 
    }}>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
        <span style={{ fontSize: '24px', marginRight: '12px' }}>
          {category.icon}
        </span>
        <div>
          <h3 style={{ 
            fontSize: '18px', 
            fontWeight: 'bold', 
            color: colors.text.primary, 
            margin: '0 0 4px 0' 
          }}>
            {category.title}
          </h3>
          <p style={{ 
            fontSize: '14px', 
            color: colors.text.secondary, 
            margin: 0 
          }}>
            {category.description}
          </p>
        </div>
      </div>

      <div style={{ space: '12px' }}>
        {data.map((item, index) => (
          <div key={index} style={{ marginBottom: '12px' }}>
            <div style={{ 
              fontSize: '14px', 
              fontWeight: '600', 
              color: colors.text.primary, 
              marginBottom: '4px' 
            }}>
              {item.label}
            </div>
            <div style={{ 
              fontSize: '14px', 
              color: colors.text.secondary,
              lineHeight: '1.4'
            }}>
              {item.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};