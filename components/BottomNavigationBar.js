import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './BottomNavigationBarStyles';
import theme from '../theme.js';

const BottomNavigationBar = ({ currentTab = 'practice', onTabPress }) => {
  const tabs = [
    { id: 'practice', icon: 'home', label: 'Practice' },
    { id: 'stats', icon: 'bar-chart', label: 'Stats' },
    { id: 'shop', icon: 'bag', label: 'Shop' },
    { id: 'profile', icon: 'person', label: 'Profile' },
  ];

  const handleTabPress = (tabId) => {
    if (onTabPress) {
      onTabPress(tabId);
    }
  };

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = currentTab === tab.id;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tabButton}
            onPress={() => handleTabPress(tab.id)}
            activeOpacity={0.7}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={`${tab.label} tab`}
            accessibilityState={{ selected: isActive }}
          >
            <View style={[styles.iconContainer, isActive && styles.activeIconContainer]}>
              <Ionicons
                name={tab.icon}
                size={24}
                color={isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.6)'}
              />
            </View>
            <Text style={[styles.tabLabel, isActive && styles.activeTabLabel]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default BottomNavigationBar; 