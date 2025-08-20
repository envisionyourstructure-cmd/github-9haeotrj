# On Notice - Australian Parliament Directory

A React Native app that provides transparency and accountability for Australian elected officials.

## Features

- Browse House of Representatives and Senate members
- View detailed member profiles
- Submit verified information tips
- Search and filter functionality
- Clean, professional interface

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Use the Expo Go app on your phone to scan the QR code, or run on an emulator.

## App Store Deployment

### iOS App Store

1. Build for iOS:
   ```bash
   npx expo build:ios
   ```

2. Follow Expo's guide for App Store submission

### Google Play Store

1. Build for Android:
   ```bash
   npx expo build:android
   ```

2. Follow Expo's guide for Play Store submission

## Configuration

- Update the admin email in `src/services/emailService.ts`
- Add real member data in `src/data/parliamentMembers.ts`
- Customize colors in `src/constants/colors.ts`

## Information Categories

The app includes the following information categories for each member:
- Home Address
- Investment Properties
- Business Ventures
- Local Hangouts
- Holiday Favourites
- Family Members
- Family Addresses
- School Addresses
- Business Addresses
- Future Ventures
- Other Information

## Contributing

All information submissions are reviewed before publication to ensure accuracy and reliability.