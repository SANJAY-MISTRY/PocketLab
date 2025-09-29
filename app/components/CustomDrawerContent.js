import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppLogo from './AppLogo';

const CustomDrawerContent = (props) => {
  const { navigation } = props;

  const DrawerItem = ({ icon, label, onPress, section = false }) => (
    <TouchableOpacity
      style={[styles.drawerItem, section && styles.sectionItem]}
      onPress={onPress}
    >
      <Ionicons name={icon} size={24} color={section ? '#4CAF50' : '#FFFFFF'} />
      <Text style={[styles.drawerLabel, section && styles.sectionLabel]}>{label}</Text>
    </TouchableOpacity>
  );

  const SectionHeader = ({ title }) => (
    <Text style={styles.sectionHeader}>{title}</Text>
  );

  return (
    <DrawerContentScrollView {...props} style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <AppLogo size={100} showText={false} variant="full" />
        </View>
        <Text style={styles.appName}>Lab Hacks</Text>
        <Text style={styles.appSubtitle}>Your Pocket Laboratory</Text>
      </View>

      <View style={styles.content}>
        <DrawerItem
          icon="home"
          label="Home"
          onPress={() => navigation.navigate('Home')}
          section
        />
        
        <DrawerItem
          icon="bulb"
          label="Hacks"
          onPress={() => navigation.navigate('Protocols')}
          section
        />

        <SectionHeader title="Lab.Helper" />
        <DrawerItem
          icon="time"
          label="Monitor"
          onPress={() => navigation.navigate('Timers')}
        />
        
        <DrawerItem
          icon="calculator"
          label="Calculators"
          onPress={() => navigation.navigate('Calculators')}
        />
        
        <DrawerItem
          icon="flask"
          label="Buffers"
          onPress={() => navigation.navigate('Calculators', { screen: 'BufferPrepCalculator' })}
        />
        
        <DrawerItem
          icon="swap-horizontal"
          label="Unit Converter"
          onPress={() => navigation.navigate('Calculators', { screen: 'UnitConversionCalculator' })}
        />
        
        <DrawerItem
          icon="grid"
          label="Tables"
          onPress={() => navigation.navigate('References')}
        />

        <SectionHeader title="PCR" />
        <DrawerItem
          icon="beaker"
          label="Master Mixes"
          onPress={() => navigation.navigate('Calculators', { screen: 'MastermixCalculator' })}
        />
        
        <DrawerItem
          icon="analytics"
          label="Electrophoresis"
          onPress={() => navigation.navigate('Protocols')}
        />

        <SectionHeader title="Extras" />
        <DrawerItem
          icon="musical-notes"
          label="Music"
          onPress={() => navigation.navigate('Formulas')}
        />
        
        <DrawerItem
          icon="star"
          label="Unicorn"
          onPress={() => navigation.navigate('Formulas')}
        />

        <SectionHeader title="Info" />
      </View>
    </DrawerContentScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 12,
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 14,
    color: '#4CAF50',
    fontStyle: 'italic',
  },
  content: {
    flex: 1,
    paddingTop: 10,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#888888',
    marginTop: 20,
    marginBottom: 10,
    marginLeft: 20,
  },
  drawerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginHorizontal: 10,
    borderRadius: 8,
  },
  sectionItem: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
  drawerLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 15,
    fontWeight: '500',
  },
  sectionLabel: {
    color: '#4CAF50',
    fontWeight: '600',
  },
});

export default CustomDrawerContent;
