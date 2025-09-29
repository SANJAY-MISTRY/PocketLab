import React from 'react';
import { Text, View } from 'react-native';
import Svg, {
    Circle,
    Defs,
    Ellipse,
    G,
    LinearGradient,
    Path,
    Rect,
    Stop
} from 'react-native-svg';

const AppLogo = ({ size = 120, showText = true, variant = 'full' }) => {
  if (variant === 'icon') {
    // Simplified icon version for app icon/small displays
    return (
      <View style={{ alignItems: 'center' }}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Defs>
            <LinearGradient id="iconGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#4CAF50" stopOpacity="1" />
              <Stop offset="50%" stopColor="#66BB6A" stopOpacity="1" />
              <Stop offset="100%" stopColor="#388E3C" stopOpacity="1" />
            </LinearGradient>
            <LinearGradient id="iconBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#1E1E1E" stopOpacity="1" />
              <Stop offset="100%" stopColor="#2A2A2A" stopOpacity="1" />
            </LinearGradient>
          </Defs>
          
          {/* Background circle */}
          <Circle cx="50" cy="50" r="48" fill="url(#iconBg)" stroke="#4CAF50" strokeWidth="3" />
          
          {/* Simplified flask */}
          <Path 
            d="M30 30 L30 40 L20 60 Q20 70 30 70 L70 70 Q80 70 80 60 L70 40 L70 30 Z" 
            fill="url(#iconGradient)" 
            stroke="#2E7D32" 
            strokeWidth="2"
          />
          
          {/* Flask neck */}
          <Rect x="40" y="20" width="20" height="15" fill="url(#iconGradient)" stroke="#2E7D32" strokeWidth="2" />
          
          {/* Flask opening */}
          <Ellipse cx="50" cy="20" rx="10" ry="4" fill="#2E7D32" />
          
          {/* Liquid */}
          <Path 
            d="M25 55 Q25 65 30 65 L70 65 Q75 65 75 55 L68 45 L32 45 Z" 
            fill="rgba(129, 199, 132, 0.8)"
          />
          
          {/* Bubbles */}
          <Circle cx="45" cy="55" r="3" fill="rgba(232, 245, 232, 0.6)" />
          <Circle cx="55" cy="50" r="2" fill="rgba(232, 245, 232, 0.6)" />
          <Circle cx="40" cy="60" r="1.5" fill="rgba(232, 245, 232, 0.6)" />
        </Svg>
      </View>
    );
  }

  // Full detailed version
  return (
    <View style={{ alignItems: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          {/* Main gradient for the flask */}
          <LinearGradient id="flaskGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#4CAF50" stopOpacity="1" />
            <Stop offset="50%" stopColor="#66BB6A" stopOpacity="1" />
            <Stop offset="100%" stopColor="#388E3C" stopOpacity="1" />
          </LinearGradient>
          
          {/* Liquid gradient */}
          <LinearGradient id="liquidGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#81C784" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#4CAF50" stopOpacity="0.9" />
          </LinearGradient>
          
          {/* Background circle gradient */}
          <LinearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#1E1E1E" stopOpacity="1" />
            <Stop offset="100%" stopColor="#2A2A2A" stopOpacity="1" />
          </LinearGradient>
          
          {/* Bubble gradient */}
          <LinearGradient id="bubbleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#E8F5E8" stopOpacity="0.6" />
            <Stop offset="100%" stopColor="#C8E6C9" stopOpacity="0.3" />
          </LinearGradient>
          
          {/* Glow effect */}
          <LinearGradient id="glowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor="#4CAF50" stopOpacity="0.3" />
            <Stop offset="100%" stopColor="#4CAF50" stopOpacity="0.1" />
          </LinearGradient>
        </Defs>
        
        {/* Outer glow */}
        <Circle cx="50" cy="50" r="49" fill="url(#glowGradient)" opacity="0.5" />
        
        {/* Background circle */}
        <Circle cx="50" cy="50" r="46" fill="url(#bgGradient)" stroke="#4CAF50" strokeWidth="2" />
        
        {/* Flask body */}
        <Path 
          d="M35 25 L35 35 L25 55 Q25 65 35 65 L65 65 Q75 65 75 55 L65 35 L65 25 Z" 
          fill="url(#flaskGradient)" 
          stroke="#2E7D32" 
          strokeWidth="1.5"
        />
        
        {/* Flask neck */}
        <Rect x="42" y="15" width="16" height="15" fill="url(#flaskGradient)" stroke="#2E7D32" strokeWidth="1.5" />
        
        {/* Flask opening */}
        <Ellipse cx="50" cy="15" rx="8" ry="3" fill="#2E7D32" />
        <Ellipse cx="50" cy="13" rx="8" ry="3" fill="url(#flaskGradient)" stroke="#2E7D32" strokeWidth="1" />
        
        {/* Liquid inside flask */}
        <Path 
          d="M30 50 Q30 60 35 60 L65 60 Q70 60 70 50 L62 40 L38 40 Z" 
          fill="url(#liquidGradient)"
        />
        
        {/* Bubbles in liquid */}
        <Circle cx="45" cy="50" r="2" fill="url(#bubbleGradient)" />
        <Circle cx="55" cy="45" r="1.5" fill="url(#bubbleGradient)" />
        <Circle cx="40" cy="55" r="1" fill="url(#bubbleGradient)" />
        <Circle cx="60" cy="52" r="1.2" fill="url(#bubbleGradient)" />
        
        {/* DNA helix decoration */}
        <G transform="translate(75, 25)">
          <Path 
            d="M0 0 Q5 5 0 10 Q-5 15 0 20" 
            stroke="#4CAF50" 
            strokeWidth="1.5" 
            fill="none"
            opacity="0.7"
          />
          <Path 
            d="M0 0 Q-5 5 0 10 Q5 15 0 20" 
            stroke="#66BB6A" 
            strokeWidth="1.5" 
            fill="none"
            opacity="0.7"
          />
          <Circle cx="0" cy="5" r="0.8" fill="#4CAF50" />
          <Circle cx="0" cy="15" r="0.8" fill="#66BB6A" />
        </G>
        
        {/* Atom symbol decoration */}
        <G transform="translate(20, 20)">
          <Circle cx="0" cy="0" r="1.5" fill="#4CAF50" />
          <Ellipse cx="0" cy="0" rx="6" ry="2" stroke="#4CAF50" strokeWidth="1" fill="none" opacity="0.6" />
          <Ellipse cx="0" cy="0" rx="2" ry="6" stroke="#66BB6A" strokeWidth="1" fill="none" opacity="0.6" />
        </G>
        
        {/* Measurement marks */}
        <G transform="translate(25, 35)">
          <Path d="M0 0 L3 0" stroke="#2E7D32" strokeWidth="1" />
          <Path d="M0 5 L3 5" stroke="#2E7D32" strokeWidth="1" />
          <Path d="M0 10 L3 10" stroke="#2E7D32" strokeWidth="1" />
          <Path d="M0 15 L3 15" stroke="#2E7D32" strokeWidth="1" />
        </G>
        
        {/* Lab equipment icons */}
        <G transform="translate(78, 70)">
          {/* Microscope icon */}
          <Circle cx="0" cy="0" r="3" fill="#4CAF50" opacity="0.4" />
          <Rect x="-1" y="-2" width="2" height="4" fill="#66BB6A" opacity="0.6" />
        </G>
      </Svg>
      
      {showText && (
        <View style={{ marginTop: 8, alignItems: 'center' }}>
          <Text style={{ 
            fontSize: size * 0.15, 
            fontWeight: 'bold', 
            color: '#4CAF50',
            letterSpacing: 1,
            textShadowColor: 'rgba(76, 175, 80, 0.3)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 2
          }}>
            POCKET
          </Text>
          <Text style={{ 
            fontSize: size * 0.12, 
            fontWeight: '600', 
            color: '#FFFFFF',
            marginTop: -2,
            textShadowColor: 'rgba(255, 255, 255, 0.1)',
            textShadowOffset: { width: 0, height: 1 },
            textShadowRadius: 1
          }}>
            LAB
          </Text>
        </View>
      )}
    </View>
  );
};

export default AppLogo;
