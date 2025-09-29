import { DefaultTheme } from 'react-native-paper';

// Scientific color palette with shades of blue, grey, and white
export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2980b9',
    accent: '#3498db',
    background: '#f5f5f5',
    surface: '#ffffff',
    text: '#2c3e50',
    disabled: '#bdc3c7',
    placeholder: '#95a5a6',
    backdrop: 'rgba(0, 0, 0, 0.5)',
    notification: '#e74c3c',
  },
  roundness: 8,
};

export default theme;