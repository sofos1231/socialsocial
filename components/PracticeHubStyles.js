import { StyleSheet, Dimensions } from 'react-native';
import theme from '../theme.js';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  
  scrollView: {
    flex: 1,
  },
  
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 120, // Space for bottom navigation
  },
  
  // Enhanced Header Section with Premium Glassmorphism (40% smaller)
  headerSection: {
    marginBottom: 24,
  },
  
  headerBackground: {
    padding: 16, // Reduced from 28 (40% smaller)
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    shadowColor: '#6366f1',
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
    // Enhanced glassmorphism with better blur
    backdropFilter: 'blur(20px)',
  },
  
  headerTitle: {
    fontSize: 24, // Reduced from 32 (40% smaller)
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8, // Reduced from 12
    letterSpacing: 0.6,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  
  headerSubtitle: {
    fontSize: 14, // Reduced from 18 (40% smaller)
    fontWeight: '500',
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    letterSpacing: 0.3,
    lineHeight: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  
  // Categories Container
  categoriesContainer: {
    marginBottom: 24,
  },
  
  categoryWrapper: {
    marginBottom: 40,
  },
  
  // Bottom spacing for smooth scrolling
  bottomSpacing: {
    height: 140,
  },
});

export default styles; 