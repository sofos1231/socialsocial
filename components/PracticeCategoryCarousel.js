import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  Animated,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import PracticeSessionCard from './PracticeSessionCard';
import styles from './PracticeCategoryCarouselStyles';
import theme from '../theme.js';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75; // Netflix-style card width
const CARD_SPACING = 16;

const PracticeCategoryCarousel = ({ category, onSessionPress, delay = 0 }) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const titleScaleAnim = useRef(new Animated.Value(0.8)).current;
  const flatListRef = useRef(null);

  // Enhanced entrance animation with delay
  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.spring(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
        Animated.spring(titleScaleAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
          tension: 50,
          friction: 8,
        }),
      ]).start();
    }, delay);

    return () => clearTimeout(timer);
  }, [delay]);

  const renderSessionCard = ({ item, index }) => (
    <PracticeSessionCard
      session={item}
      onPress={() => onSessionPress(category.id, item.id)}
      delay={delay + (index * 100)}
    />
  );

  const getItemLayout = (data, index) => ({
    length: CARD_WIDTH + CARD_SPACING,
    offset: (CARD_WIDTH + CARD_SPACING) * index,
    index,
  });

  const handlePrevious = () => {
    if (flatListRef.current) {
      // Scroll to previous item
      const currentIndex = Math.floor(
        (flatListRef.current._contentOffset || 0) / (CARD_WIDTH + CARD_SPACING)
      );
      const targetIndex = Math.max(0, currentIndex - 1);
      flatListRef.current.scrollToIndex({
        index: targetIndex,
        animated: true,
      });
    }
  };

  const handleNext = () => {
    if (flatListRef.current) {
      // Scroll to next item
      const currentIndex = Math.floor(
        (flatListRef.current._contentOffset || 0) / (CARD_WIDTH + CARD_SPACING)
      );
      const targetIndex = Math.min(
        category.sessions.length - 1,
        currentIndex + 1
      );
      flatListRef.current.scrollToIndex({
        index: targetIndex,
        animated: true,
      });
    }
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
        },
      ]}
    >
      {/* Category Header */}
      <Animated.View
        style={[
          styles.categoryHeader,
          {
            transform: [{ scale: titleScaleAnim }],
          },
        ]}
      >
        <View style={styles.categoryTitleContainer}>
          <View style={styles.categoryIconContainer}>
            <Ionicons
              name={category.icon}
              size={24}
              color={theme.colors.primary}
            />
          </View>
          <View style={styles.categoryTextContainer}>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <Text style={styles.categorySubtitle}>{category.subtitle}</Text>
          </View>
        </View>
      </Animated.View>

      {/* Netflix-Style Carousel */}
      <View style={styles.carouselContainer}>
        <FlatList
          ref={flatListRef}
          data={category.sessions}
          renderItem={renderSessionCard}
          keyExtractor={(item) => item.id}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          snapToInterval={CARD_WIDTH + CARD_SPACING}
          snapToAlignment="start"
          decelerationRate="fast"
          bounces={false}
          removeClippedSubviews={true}
          maxToRenderPerBatch={3}
          windowSize={5}
          initialNumToRender={2}
          getItemLayout={getItemLayout}
          contentContainerStyle={styles.carouselContent}
          ItemSeparatorComponent={() => <View style={{ width: CARD_SPACING }} />}
        />

        {/* Navigation Buttons */}
        {category.sessions.length > 1 && (
          <>
            <TouchableOpacity
              style={[styles.navButton, styles.navButtonLeft]}
              onPress={handlePrevious}
              activeOpacity={0.8}
            >
              <Ionicons name="chevron-back" size={24} color="#ffffff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.navButton, styles.navButtonRight]}
              onPress={handleNext}
              activeOpacity={0.8}
            >
              <Ionicons name="chevron-forward" size={24} color="#ffffff" />
            </TouchableOpacity>
          </>
        )}
      </View>
    </Animated.View>
  );
};

export default PracticeCategoryCarousel; 