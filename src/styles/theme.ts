import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const theme = {
  colors: {
    primary: {
      main: '#4A90E2',
      light: '#6BB6FF', 
      dark: '#357ABD',
      gradient: ['#667eea', '#764ba2'] as const
    },
    secondary: {
      main: '#FF6B9D',
      light: '#FFB3DA',
      dark: '#E91E63'
    },
    background: {
      primary: '#F8F9FA',
      secondary: '#FFFFFF',
      card: 'rgba(255, 255, 255, 0.9)',
      overlay: 'rgba(0, 0, 0, 0.5)'
    },
    text: {
      primary: '#2C3E50',
      secondary: '#7F8C8D',
      light: '#BDC3C7',
      white: '#FFFFFF'
    },
    success: '#27AE60',
    warning: '#F39C12',
    error: '#E74C3C',
    info: '#3498DB'
  },
  shadows: {
    card: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 5,
    },
    button: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.15,
      shadowRadius: 5,
      elevation: 3,
    },
    elevated: {
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 8,
    }
  },
  borderRadius: {
    small: 8,
    medium: 12,
    large: 20,
    round: 50
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48
  },
  typography: {
    fontFamily: {
      light: 'System',
      normal: 'System',
      medium: 'System',
      bold: 'System'
    },
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 24,
      xxl: 32
    },
    weights: {
      light: '300' as const,
      normal: '400' as const,
      medium: '500' as const,
      bold: '600' as const
    }
  },
  transitions: {
    default: '0.3s ease',
    fast: '0.15s ease',
    slow: '0.5s ease'
  },
  layout: {
    window: {
      width,
      height
    },
    isSmallDevice: width < 375,
    headerHeight: 80,
    tabBarHeight: 80
  }
};

export type Theme = typeof theme;
