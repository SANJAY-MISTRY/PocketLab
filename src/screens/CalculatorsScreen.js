import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Paragraph } from 'react-native-paper';

const CalculatorsScreen = ({ navigation }) => {
  const calculators = [
    {
      title: 'Molarity Calculator',
      description: 'Calculate molarity, mass, or volume',
      onPress: () => navigation.navigate('MolarityCalculator'),
    },
    {
      title: 'Dilution Calculator',
      description: 'For stock solution dilutions (C₁V₁ = C₂V₂)',
      onPress: () => navigation.navigate('DilutionCalculator'),
    },
    {
      title: 'Buffer Preparation',
      description: 'Assist in preparing common lab buffers',
      onPress: () => navigation.navigate('BufferCalculator'),
    },
    {
      title: 'Mastermix Calculator',
      description: 'For PCR and other molecular biology reactions',
      onPress: () => navigation.navigate('MastermixCalculator'),
    },
    {
      title: 'Unit Converter Pro',
      description: 'Convert between scientific units',
      onPress: () => navigation.navigate('UnitConverter'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Scientific Calculators</Title>
      </View>

      <View style={styles.cardsContainer}>
        {calculators.map((calculator, index) => (
          <Card 
            key={index} 
            style={styles.card} 
            onPress={calculator.onPress}
          >
            <Card.Title title={calculator.title} />
            <Card.Content>
              <Paragraph>{calculator.description}</Paragraph>
            </Card.Content>
          </Card>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  cardsContainer: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
});

export default CalculatorsScreen;