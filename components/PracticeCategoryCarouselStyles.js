import { StyleSheet, Dimensions } from 'react-native';
import theme from '../theme.js';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    marginBottom: 32,
  },

  // Category Header
  categoryHeader: {
    marginBottom: 20,
    paddingHorizontal: 4,
  },

  categoryTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.3)',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  categoryTextContainer: {
    flex: 1,
  },

  categoryTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },

  categorySubtitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.7)',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },

  // Carousel Container
  carouselContainer: {
    position: 'relative',
    height: 280, // Fixed height for consistent layout
  },

  carouselContent: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },

  // Navigation Buttons
  navButton: {
    position: 'absolute',
    top: '50%',
    transform: [{ translateY: -20 }],
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
    zIndex: 10,
  },

  navButtonLeft: {
    left: 8,
  },

  navButtonRight: {
    right: 8,
  },
});

export default styles; 