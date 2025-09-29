import React from 'react';
import { View } from 'react-native';
import Svg, {
    Circle,
    Defs,
    Ellipse,
    LinearGradient,
    Path,
    Rect,
    Stop
} from 'react-native-svg';

const AppIcon = ({ size = 512 }) => {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 512 512">
        <Defs>
          {/* Main gradient for the flask */}
          <LinearGradient id="flaskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#4CAF50" stopOpacity="1" />
            <Stop offset="50%" stopColor="#66BB6A" stopOpacity="1" />
            <Stop offset="100%" stopColor="#388E3C" stopOpacity="1" />
          </LinearGradient>
          
          {/* Liquid gradient */}
          <LinearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#81C784" stopOpacity="0.9" />
            <Stop offset="100%" stopColor="#4CAF50" stopOpacity="1" />
          </LinearGradient>
          
          {/* Background gradient */}
          <LinearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#1A1A1A" stopOpacity="1" />
            <Stop offset="100%" stopColor="#2D2D2D" stopOpacity="1" />
          </LinearGradient>
          
          {/* Bubble gradient */}
          <LinearGradient id="bubbleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#E8F5E8" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#C8E6C9" stopOpacity="0.4" />
          </LinearGradient>
        </Defs>
        
        {/* Background circle */}
        <Circle cx="256" cy="256" r="240" fill="url(#bgGradient)" stroke="#4CAF50" strokeWidth="12" />
        
        {/* Flask body - larger and more prominent */}
        <Path 
          d="M180 130 L180 180 L130 280 Q130 330 180 330 L332 330 Q382 330 382 280 L332 180 L332 130 Z" 
          fill="url(#flaskGradient)" 
          stroke="#2E7D32" 
          strokeWidth="8"
        />
        
        {/* Flask neck - wider */}
        <Rect x="215" y="80" width="82" height="75" fill="url(#flaskGradient)" stroke="#2E7D32" strokeWidth="8" />
        
        {/* Flask opening */}
        <Ellipse cx="256" cy="80" rx="41" ry="15" fill="#2E7D32" />
        <Ellipse cx="256" cy="70" rx="41" ry="15" fill="url(#flaskGradient)" stroke="#2E7D32" strokeWidth="4" />
        
        {/* Liquid inside flask - more prominent */}
        <Path 
          d="M155 250 Q155 305 180 305 L332 305 Q357 305 357 250 L320 200 L192 200 Z" 
          fill="url(#liquidGradient)"
        />
        
        {/* Larger bubbles in liquid */}
        <Circle cx="230" cy="250" r="12" fill="url(#bubbleGradient)" />
        <Circle cx="280" cy="225" r="9" fill="url(#bubbleGradient)" />
        <Circle cx="200" cy="280" r="6" fill="url(#bubbleGradient)" />
        <Circle cx="310" cy="260" r="8" fill="url(#bubbleGradient)" />
        <Circle cx="250" cy="280" r="5" fill="url(#bubbleGradient)" />
        
        {/* Measurement marks on flask */}
        <Path d="M130 200 L155 200" stroke="#2E7D32" strokeWidth="4" />
        <Path d="M130 225 L155 225" stroke="#2E7D32" strokeWidth="4" />
        <Path d="M130 250 L155 250" stroke="#2E7D32" strokeWidth="4" />
        <Path d="M130 275 L155 275" stroke="#2E7D32" strokeWidth="4" />
        <Path d="M130 300 L155 300" stroke="#2E7D32" strokeWidth="4" />
        
        {/* Subtle glow effect */}
        <Circle cx="256" cy="256" r="240" fill="none" stroke="#4CAF50" strokeWidth="2" opacity="0.3" />
      </Svg>
    </View>
  );
};

export default AppIcon;
