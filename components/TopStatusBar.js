import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './TopStatusBarStyles';
import theme from '../theme.js';

const TopStatusBar = () => {
  return (
    <View style={styles.container}>
      {/* Level Section */}
      <View style={styles.levelSection}>
        <View style={styles.levelIconContainer}>
          <Ionicons name="shield" size={20} color="#22c55e" />
          <Text style={styles.levelText}>5</Text>
        </View>
        <View style={styles.levelInfo}>
          <Text style={styles.levelLabel}>Level 5</Text>
          <View style={styles.progressBar}>
            <View style={styles.progressFill} />
          </View>
        </View>
      </View>

      {/* Resources Section */}
      <View style={styles.resourcesSection}>
        {/* Coins */}
        <View style={styles.resourceItem}>
          <Ionicons name="diamond" size={18} color="#fbbf24" />
          <Text style={styles.resourceText}>1,250</Text>
        </View>

        {/* Gems */}
        <View style={styles.resourceItem}>
          <Ionicons name="diamond" size={18} color="#6366f1" />
          <Text style={styles.resourceText}>8</Text>
        </View>

        {/* Add Button */}
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={20} color="#ffffff" />
        </TouchableOpacity>

        {/* Streak */}
        <View style={styles.resourceItem}>
          <Ionicons name="flame" size={18} color="#f59e0b" />
          <Text style={styles.resourceText}>5</Text>
        </View>
      </View>
    </View>
  );
};

export default TopStatusBar; 