import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppLogo from '../components/AppLogo';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation();

  const QuickActionCard = ({ title, subtitle, icon, color, onPress }) => (
    <TouchableOpacity style={[styles.quickCard, { borderLeftColor: color }]} onPress={onPress}>
      <View style={[styles.quickIconContainer, { backgroundColor: color }]}>
        <Ionicons name={icon} size={28} color="#FFFFFF" />
      </View>
      <View style={styles.quickCardContent}>
        <Text style={styles.quickCardTitle}>{title}</Text>
        <Text style={styles.quickCardSubtitle}>{subtitle}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#666666" />
    </TouchableOpacity>
  );

  const FeatureCard = ({ title, subtitle, icon, color, onPress, size = 'medium' }) => (
    <TouchableOpacity
      style={[
        styles.featureCard,
        size === 'large' ? styles.largeFeatureCard : styles.mediumFeatureCard
      ]}
      onPress={onPress}
    >
      <View style={[styles.featureIconContainer, { backgroundColor: color }]}>
        <Ionicons name={icon} size={size === 'large' ? 32 : 24} color="#FFFFFF" />
      </View>
      <Text style={styles.featureTitle}>{title}</Text>
      {subtitle && <Text style={styles.featureSubtitle}>{subtitle}</Text>}
    </TouchableOpacity>
  );

  const CategorySection = ({ title, children }) => (
    <View style={styles.categorySection}>
      <Text style={styles.categoryTitle}>{title}</Text>
      {children}
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Header with Logo */}
        <View style={styles.header}>
          <AppLogo size={80} showText={false} variant="full" />
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>PocketLab</Text>
            <Text style={styles.headerSubtitle}>Your Pocket Laboratory</Text>
          </View>
        </View>

        {/* Quick Actions */}
        <CategorySection title="Quick Actions">
          <QuickActionCard
            title="Dilution Calculator"
            subtitle="Calculate C1V1 = C2V2 quickly"
            icon="calculator"
            color="#4CAF50"
            onPress={() => navigation.navigate('DilutionCalculator')}
          />
          <QuickActionCard
            title="Unit Converter"
            subtitle="Convert volumes, masses & concentrations"
            icon="swap-horizontal"
            color="#2196F3"
            onPress={() => navigation.navigate('UnitConversionCalculator')}
          />
          <QuickActionCard
            title="Buffer Preparation"
            subtitle="Calculate buffer compositions & pH"
            icon="flask"
            color="#FF9800"
            onPress={() => navigation.navigate('BufferPrepCalculator')}
          />
        </CategorySection>

        {/* Lab Helper Tools */}
        <CategorySection title="Lab.Helper">
          <View style={styles.featureGrid}>
            <FeatureCard
              title="Calculators"
              subtitle="All lab calculations"
              icon="calculator"
              color="#E91E63"
              size="large"
              onPress={() => navigation.navigate('Calculators')}
            />
            <FeatureCard
              title="Monitor"
              subtitle="Timers & counters"
              icon="timer"
              color="#4CAF50"
              onPress={() => navigation.navigate('Timers')}
            />
            <FeatureCard
              title="Tables"
              subtitle="Reference data"
              icon="grid"
              color="#2196F3"
              onPress={() => navigation.navigate('References')}
            />
            <FeatureCard
              title="Library"
              subtitle="Formulas & equations"
              icon="library"
              color="#9C27B0"
              onPress={() => navigation.navigate('Formulas')}
            />
          </View>
        </CategorySection>

        {/* PCR & Molecular Biology */}
        <CategorySection title="PCR & Molecular Biology">
          <View style={styles.featureGrid}>
            <FeatureCard
              title="Master Mixes"
              subtitle="PCR calculations"
              icon="beaker"
              color="#FF5722"
              onPress={() => navigation.navigate('MastermixCalculator')}
            />
            <FeatureCard
              title="Mass/Mol"
              subtitle="Molecular calculations"
              icon="analytics"
              color="#795548"
              onPress={() => navigation.navigate('MolarityCalculator')}
            />
            <FeatureCard
              title="Genetics"
              subtitle="DNA/RNA tools"
              icon="git-network"
              color="#607D8B"
              onPress={() => navigation.navigate('References')}
            />
            <FeatureCard
              title="Protocols"
              subtitle="Step-by-step guides"
              icon="document-text"
              color="#3F51B5"
              onPress={() => navigation.navigate('Protocols')}
            />
          </View>
        </CategorySection>

        {/* Lab Hacks & Extras */}
        <CategorySection title="Lab Hacks & Extras">
          <View style={styles.featureGrid}>
            <FeatureCard
              title="Hacks"
              subtitle="Lab tips & tricks"
              icon="bulb"
              color="#FF9800"
              onPress={() => navigation.navigate('Protocols')}
            />
            <FeatureCard
              title="Music"
              subtitle="Lab playlist"
              icon="musical-notes"
              color="#E91E63"
              onPress={() => navigation.navigate('Formulas')}
            />
            <FeatureCard
              title="Lab.LOL"
              subtitle="Science humor"
              icon="happy"
              color="#4CAF50"
              onPress={() => navigation.navigate('Protocols')}
            />
            <FeatureCard
              title="Unicorn"
              subtitle="Special features"
              icon="star"
              color="#9C27B0"
              onPress={() => navigation.navigate('Formulas')}
            />
          </View>
        </CategorySection>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  headerText: {
    marginLeft: 20,
    flex: 1,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#4CAF50',
    fontStyle: 'italic',
    opacity: 0.9,
  },
  categorySection: {
    marginBottom: 32,
  },
  categoryTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
    marginLeft: 4,
    letterSpacing: 0.3,
  },
  quickCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  quickIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  quickCardContent: {
    flex: 1,
  },
  quickCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  quickCardSubtitle: {
    fontSize: 14,
    color: '#AAAAAA',
    lineHeight: 20,
  },
  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featureCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  mediumFeatureCard: {
    width: (width - 60) / 2,
    minHeight: 140,
  },
  largeFeatureCard: {
    width: width - 40,
    minHeight: 120,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  featureIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 4,
  },
  featureSubtitle: {
    fontSize: 12,
    color: '#AAAAAA',
    textAlign: 'center',
    lineHeight: 16,
  },
});

export default HomeScreen;
