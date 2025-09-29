import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { Title, Card, Paragraph, Button } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function CalculatorsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Title style={styles.title}>Scientific Calculators</Title>
      
      <Card style={styles.card} onPress={() => router.push('/calculators/molarity')}>
        <Card.Content>
          <Title>Molarity Calculator</Title>
          <Paragraph>Calculate concentration, mass, or volume for chemical solutions</Paragraph>
        </Card.Content>
        <Card.Actions>
          <Button mode="contained">Open</Button>
        </Card.Actions>
      </Card>
      
      <Card style={styles.card} onPress={() => router.push('/calculators/dilution')}>
        <Card.Content>
          <Title>Dilution Calculator</Title>
          <Paragraph>Calculate parameters for solution dilutions (C₁V₁ = C₂V₂)</Paragraph>
        </Card.Content>
        <Card.Actions>
          <Button mode="contained">Open</Button>
        </Card.Actions>
      </Card>
      
      <Card style={styles.card} onPress={() => router.push('/calculators/ph')}>
        <Card.Content>
          <Title>pH Calculator</Title>
          <Paragraph>Calculate pH, pOH, H⁺ and OH⁻ concentrations</Paragraph>
        </Card.Content>
        <Card.Actions>
          <Button mode="contained">Open</Button>
        </Card.Actions>
      </Card>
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
  card: {
    marginBottom: 16,
  },
});