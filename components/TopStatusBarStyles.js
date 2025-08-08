import { StyleSheet } from 'react-native';
import theme from '../theme.js';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },

  // Level Section
  levelSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  levelIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(34, 197, 94, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.3)',
  },

  levelText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#22c55e',
    marginTop: -2,
  },

  levelInfo: {
    flex: 1,
  },

  levelLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },

  progressBar: {
    width: 80,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },

  progressFill: {
    width: '75%',
    height: '100%',
    backgroundColor: '#22c55e',
    borderRadius: 2,
  },

  // Resources Section
  resourcesSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },

  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  resourceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },

  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#22c55e',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default styles; 