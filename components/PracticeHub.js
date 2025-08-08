import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import PracticeCategoryCarousel from './PracticeCategoryCarousel';
import styles from './PracticeHubStyles';
import theme from '../theme.js';

const { width, height } = Dimensions.get('window');

const PracticeHub = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const headerScaleAnim = useRef(new Animated.Value(0.8)).current;

  // Mock data for Netflix-style categories
  const practiceCategories = [
    {
      id: 'dating-romance',
      title: 'Dating & Romance',
      subtitle: 'Master the art of romantic connections',
      icon: 'heart',
      sessions: [
        {
          id: 'eye-contact',
          title: 'Mastering Eye Contact',
          subtitle: 'Build connection through gaze',
          coverImage: '👁️',
          tags: ['🔥 Trending', '⏱ 90 sec'],
          xp: 25,
          time: '2 min',
          progress: 0,
          status: 'unlocked',
        },
        {
          id: 'handshake',
          title: 'Confident Handshake',
          subtitle: 'Make a strong first impression',
          coverImage: '🤝',
          tags: ['⚡ Quick Drill'],
          xp: 15,
          time: '1 min',
          progress: 0,
          status: 'unlocked',
        },
        {
          id: 'opening-lines',
          title: 'Opening Lines',
          subtitle: 'Start conversations with confidence',
          coverImage: '💬',
          tags: ['🔥 Trending', '⏱ 90 sec'],
          xp: 30,
          time: '3 min',
          progress: 65,
          status: 'in-progress',
        },
        {
          id: 'body-language',
          title: 'Body Language',
          subtitle: 'Non-verbal communication mastery',
          coverImage: '🧍',
          tags: ['⭐ Premium'],
          xp: 50,
          time: '5 min',
          progress: 0,
          status: 'locked',
        },
      ],
    },
    {
      id: 'job-interviews',
      title: 'Job Interviews',
      subtitle: 'Nail your next opportunity',
      icon: 'briefcase',
      sessions: [
        {
          id: 'self-intro',
          title: 'Self Introduction',
          subtitle: 'Make a memorable first impression',
          coverImage: '👤',
          tags: ['⚡ Quick Drill'],
          xp: 20,
          time: '2 min',
          progress: 0,
          status: 'unlocked',
        },
        {
          id: 'behavioral',
          title: 'Behavioral Questions',
          subtitle: 'Answer with STAR method',
          coverImage: '🎯',
          tags: ['🔥 Trending'],
          xp: 35,
          time: '4 min',
          progress: 0,
          status: 'unlocked',
        },
        {
          id: 'salary-negotiation',
          title: 'Salary Negotiation',
          subtitle: 'Get the compensation you deserve',
          coverImage: '💰',
          tags: ['⭐ Premium'],
          xp: 60,
          time: '6 min',
          progress: 0,
          status: 'locked',
        },
      ],
    },
    {
      id: 'social-confidence',
      title: 'Social Confidence',
      subtitle: 'Train your charisma & presence',
      icon: 'chatbubbles',
      sessions: [
        {
          id: 'active-listening',
          title: 'Active Listening',
          subtitle: 'Show genuine interest',
          coverImage: '👂',
          tags: ['⚡ Quick Drill'],
          xp: 18,
          time: '2 min',
          progress: 100,
          status: 'completed',
        },
        {
          id: 'storytelling',
          title: 'Storytelling',
          subtitle: 'Captivate with your narratives',
          coverImage: '📖',
          tags: ['🔥 Trending'],
          xp: 40,
          time: '4 min',
          progress: 0,
          status: 'unlocked',
        },
        {
          id: 'public-speaking',
          title: 'Public Speaking',
          subtitle: 'Command attention with confidence',
          coverImage: '🎤',
          tags: ['⭐ Premium'],
          xp: 75,
          time: '8 min',
          progress: 0,
          status: 'locked',
        },
      ],
    },
    {
      id: 'networking',
      title: 'Professional Networking',
      subtitle: 'Build meaningful business relationships',
      icon: 'people',
      sessions: [
        {
          id: 'elevator-pitch',
          title: 'Elevator Pitch',
          subtitle: 'Introduce yourself in 30 seconds',
          coverImage: '🚀',
          tags: ['⚡ Quick Drill'],
          xp: 25,
          time: '2 min',
          progress: 0,
          status: 'unlocked',
        },
        {
          id: 'follow-up',
          title: 'Follow-up Messages',
          subtitle: 'Maintain connections',
          coverImage: '📧',
          tags: ['🔥 Trending'],
          xp: 30,
          time: '3 min',
          progress: 0,
          status: 'unlocked',
        },
      ],
    },
  ];

  // Enhanced entrance animation
  useEffect(() => {
    Animated.parallel([
      Animated.spring(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        tension: 40,
        friction: 8,
      }),
      Animated.spring(headerScaleAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
        tension: 40,
        friction: 8,
      }),
    ]).start();
  }, []);

  const handleSessionPress = (categoryId, sessionId) => {
    // Haptic feedback
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    console.log(`Session pressed: ${categoryId} - ${sessionId}`);
    // Placeholder for navigation logic
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      {/* Main Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={true}
        decelerationRate="fast"
        removeClippedSubviews={true}
        maxToRenderPerBatch={3}
        windowSize={5}
        initialNumToRender={2}
      >
        {/* Enhanced Header Section with Glassmorphism */}
        <Animated.View 
          style={[
            styles.headerSection,
            {
              transform: [{ scale: headerScaleAnim }]
            }
          ]}
        >
          <LinearGradient
            colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
            style={styles.headerBackground}
          >
            <Animated.Text style={styles.headerTitle}>
              Practice Hub
            </Animated.Text>
            <Animated.Text style={styles.headerSubtitle}>
              Choose your training path
            </Animated.Text>
          </LinearGradient>
        </Animated.View>

        {/* Netflix-Style Category Carousels */}
        <View style={styles.categoriesContainer}>
          {practiceCategories.map((category, index) => (
            <Animated.View
              key={category.id}
              style={[
                styles.categoryWrapper,
                {
                  opacity: fadeAnim,
                  transform: [{
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [50, 0],
                    })
                  }]
                }
              ]}
            >
              <PracticeCategoryCarousel
                category={category}
                onSessionPress={handleSessionPress}
                delay={index * 200}
              />
            </Animated.View>
          ))}
        </View>

        {/* Bottom spacing for smooth scrolling */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PracticeHub; 