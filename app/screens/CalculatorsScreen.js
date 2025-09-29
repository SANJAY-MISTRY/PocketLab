import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const calculators = [
  {
    id: '1',
    name: 'Dilution Calculator',
    description: 'Calculate dilution of stock',
    screen: 'DilutionCalculator',
    icon: 'flask',
    color: '#E91E63'
  },
  {
    id: '2',
    name: 'Mass molarity Calculator',
    description: 'Calculate mass of ingredients',
    screen: 'MolarityCalculator',
    icon: 'scale',
    color: '#FF9800'
  },
  {
    id: '3',
    name: 'Plain old Calculator',
    description: 'Addition, Subtraction, Multiplication, Division, Power and Percentage',
    screen: 'BufferPrepCalculator',
    icon: 'calculator',
    color: '#2196F3'
  },
  {
    id: '4',
    name: 'Unit Converter',
    description: 'Temperature, Volume, Concentration, OD₆₀₀, etc.',
    screen: 'UnitConversionCalculator',
    icon: 'swap-horizontal',
    color: '#4CAF50'
  },
];

const CalculatorsScreen = () => {
  const navigation = useNavigation();

  const CalculatorCard = ({ item }) => (
    <TouchableOpacity
      style={[styles.card, { borderColor: item.color }]}
      onPress={() => navigation.navigate(item.screen)}
    >
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon} size={32} color="#FFFFFF" />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.name}</Text>
        <Text style={styles.cardDescription}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {calculators.map((calculator) => (
          <CalculatorCard key={calculator.id} item={calculator} />
        ))}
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
    padding: 16,
  },
  card: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    color: '#AAAAAA',
    lineHeight: 20,
  },
});

export default CalculatorsScreen;
