// Generate random username between 0 and 27,999,999
export const generateRandomUsername = (): string => {
  const min = 0;
  const max = 27999999;
  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
  return randomNumber.toString();
};

// Check if username is already taken (in real app, this would check database)
export const isUsernameAvailable = (username: string): boolean => {
  // For now, always return true since we don't have a real database
  // In production, this would check against existing usernames
  return true;
};

// Generate unique username that's not already taken
export const generateUniqueUsername = (): string => {
  let username = generateRandomUsername();
  let attempts = 0;
  const maxAttempts = 100;
  
  while (!isUsernameAvailable(username) && attempts < maxAttempts) {
    username = generateRandomUsername();
    attempts++;
  }
  
  if (attempts >= maxAttempts) {
    // Fallback: add timestamp to ensure uniqueness
    username = `${generateRandomUsername()}${Date.now().toString().slice(-3)}`;
  }
  
  return username;
};