import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Title, Chip, Card, Paragraph, List } from 'react-native-paper';

export default function ReferencesScreen() {
  const [activeTab, setActiveTab] = useState('formulas');

  return (
    <ScrollView style={styles.container}>
      <Title style={styles.title}>Scientific References</Title>
      
      <View style={styles.chipContainer}>
        <Chip 
          selected={activeTab === 'formulas'} 
          onPress={() => setActiveTab('formulas')}
          style={styles.chip}
        >
          Formulas
        </Chip>
        <Chip 
          selected={activeTab === 'constants'} 
          onPress={() => setActiveTab('constants')}
          style={styles.chip}
        >
          Constants
        </Chip>
        <Chip 
          selected={activeTab === 'weights'} 
          onPress={() => setActiveTab('weights')}
          style={styles.chip}
        >
          Molecular Weights
        </Chip>
        <Chip 
          selected={activeTab === 'safety'} 
          onPress={() => setActiveTab('safety')}
          style={styles.chip}
        >
          Safety
        </Chip>
      </View>
      
      {activeTab === 'formulas' && (
        <>
          <Card style={styles.card}>
            <Card.Content>
              <Title>Molarity</Title>
              <Paragraph>M = n / V</Paragraph>
              <Paragraph>Where:</Paragraph>
              <Paragraph>M = Molarity (mol/L)</Paragraph>
              <Paragraph>n = Number of moles (mol)</Paragraph>
              <Paragraph>V = Volume (L)</Paragraph>
            </Card.Content>
          </Card>
          
          <Card style={styles.card}>
            <Card.Content>
              <Title>pH</Title>
              <Paragraph>pH = -log[H⁺]</Paragraph>
              <Paragraph>Where:</Paragraph>
              <Paragraph>[H⁺] = Hydrogen ion concentration (mol/L)</Paragraph>
            </Card.Content>
          </Card>
        </>
      )}
      
      {activeTab === 'constants' && (
        <>
          <List.Section>
            <List.Subheader>Physical Constants</List.Subheader>
            <List.Item title="Avogadro's Number" description="6.022 × 10²³ mol⁻¹" />
            <List.Item title="Gas Constant (R)" description="8.314 J·K⁻¹·mol⁻¹" />
            <List.Item title="Planck's Constant" description="6.626 × 10⁻³⁴ J·s" />
            <List.Item title="Speed of Light" description="2.998 × 10⁸ m/s" />
          </List.Section>
        </>
      )}
      
      {activeTab === 'weights' && (
        <>
          <List.Section>
            <List.Subheader>Common Chemicals</List.Subheader>
            <List.Item title="Water (H₂O)" description="18.02 g/mol" />
            <List.Item title="Sodium Chloride (NaCl)" description="58.44 g/mol" />
            <List.Item title="Glucose (C₆H₁₂O₆)" description="180.16 g/mol" />
            <List.Item title="Ethanol (C₂H₅OH)" description="46.07 g/mol" />
          </List.Section>
        </>
      )}
      
      {activeTab === 'safety' && (
        <>
          <Card style={styles.card}>
            <Card.Content>
              <Title>Lab Safety Guidelines</Title>
              <Paragraph>• Always wear appropriate PPE (lab coat, gloves, safety goggles)</Paragraph>
              <Paragraph>• Know the location of safety equipment (eyewash, shower, fire extinguisher)</Paragraph>
              <Paragraph>• Never eat or drink in the laboratory</Paragraph>
              <Paragraph>• Label all containers properly</Paragraph>
              <Paragraph>• Dispose of waste in designated containers</Paragraph>
            </Card.Content>
          </Card>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  chip: {
    margin: 4,
  },
  card: {
    marginBottom: 16,
  },
});