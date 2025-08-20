import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { HomeScreen } from './screens/HomeScreen';
import { MembersListScreen } from './screens/MembersListScreen';
import { MemberDetailScreen } from './screens/MemberDetailScreen';
import { AdminScreen } from './screens/AdminScreen';
import { AboutScreen } from './screens/AboutScreen';
import { JudgesMapScreen } from './screens/JudgesMapScreen';
import { JudgesListScreen } from './screens/JudgesListScreen';
import { JudgeDetailScreen } from './screens/JudgeDetailScreen';
import { ProximityMapScreen } from './screens/ProximityMapScreen';
import { DigitalArchiveScreen } from './screens/DigitalArchiveScreen';
import { ArchiveCategoryDetailScreen } from './screens/ArchiveCategoryDetailScreen';
import { PoliticalMemesScreen } from './screens/PoliticalMemesScreen';
import { UserProfileScreen } from './screens/UserProfileScreen';
import { ChvaderLiveChatScreen } from './screens/ChvaderLiveChatScreen';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/chat" element={<ChvaderLiveChatScreen />} />
          <Route path="/members/:house" element={<MembersListScreen />} />
          <Route path="/member/:id" element={<MemberDetailScreen />} />
          <Route path="/admin" element={<AdminScreen />} />
          <Route path="/about" element={<AboutScreen />} />
          <Route path="/judges" element={<JudgesMapScreen />} />
          <Route path="/judges/:state" element={<JudgesListScreen />} />
          <Route path="/judge/:id" element={<JudgeDetailScreen />} />
          <Route path="/proximity-map" element={<ProximityMapScreen />} />
          <Route path="/archive" element={<DigitalArchiveScreen />} />
          <Route path="/archive/:categoryKey" element={<ArchiveCategoryDetailScreen />} />
          <Route path="/political-memes" element={<PoliticalMemesScreen />} />
          <Route path="/profile" element={<UserProfileScreen />} />
        </Routes>
      </Router>
      <PWAInstallPrompt />
    </ThemeProvider>
  );
}