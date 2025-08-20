import { MemberDetails, JudgeDetails } from '../types';

type InformationLevel = 'none' | 'low' | 'medium' | 'high' | 'saturated';

export const calculateInformationLevel = (
  details: MemberDetails | JudgeDetails
): InformationLevel => {
  let infoCount = 0;
  
  // Count non-empty fields
  Object.values(details).forEach(value => {
    if (value) {
      if (Array.isArray(value) && value.length > 0) {
        infoCount += value.length;
      } else if (typeof value === 'string' && value.trim()) {
        infoCount += 1;
      }
    }
  });

  // Determine level based on info count
  if (infoCount === 0) return 'none';
  if (infoCount <= 2) return 'low';
  if (infoCount <= 5) return 'medium';
  if (infoCount <= 10) return 'high';
  return 'saturated';
};
