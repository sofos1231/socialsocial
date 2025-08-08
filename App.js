    import React, { useState } from 'react';
import { View, StyleSheet, StatusBar, TouchableOpacity, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TopStatusBar from './components/TopStatusBar';
import BottomNavigationBar from './components/BottomNavigationBar';
import PracticeHub from './components/PracticeHub';
import MissionScreen from './components/MissionScreen';

    export default function App() {
  const [currentTab, setCurrentTab] = useState('practice');
  const [showMission, setShowMission] = useState(false);

  const handleTabPress = (tabName) => {
    setCurrentTab(tabName);
    console.log(`Switched to ${tabName} tab`);
  };

  // Mock navigation object for MissionScreen
  const mockNavigation = {
    goBack: () => setShowMission(false)
  };

  if (showMission) {
    return (
      <SafeAreaProvider>
        <MissionScreen navigation={mockNavigation} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
        <LinearGradient
          colors={['#1a1a2e', '#16213e', '#0f3460']}
          style={styles.background}
        >
          <TopStatusBar />
          <View style={styles.content}>
            {currentTab === 'practice' && (
              <View style={styles.practiceContainer}>
                <PracticeHub />
              </View>
            )}
            {currentTab === 'stats' && (
              <View style={styles.placeholderContent}>
                {/* Stats content will be added later */}
              </View>
            )}
            {currentTab === 'shop' && (
              <View style={styles.placeholderContent}>
                {/* Shop content will be added later */}
              </View>
            )}
            {currentTab === 'profile' && (
              <View style={styles.placeholderContent}>
                {/* Profile content will be added later */}
              </View>
            )}
          </View>
          <BottomNavigationBar 
            currentTab={currentTab}
            onTabPress={handleTabPress}
          />
        </LinearGradient>
      </View>
    </SafeAreaProvider>
  );
}

    const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        flex: 1,
    },
                               content: {
            flex: 1,
            paddingTop: 60, // Space for the TopStatusBar
            paddingBottom: 20, // Minimal padding since SafeAreaView handles bottom spacing
          },
          placeholderContent: {
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          },
          practiceContainer: {
            flex: 1,
          },
          missionButton: {
            backgroundColor: '#6366f1',
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderRadius: 8,
            margin: 20,
            alignSelf: 'center',
          },
          missionButtonText: {
            color: '#ffffff',
            fontSize: 16,
            fontWeight: '600',
          },
}); 