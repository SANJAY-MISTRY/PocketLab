import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Text } from 'react-native-paper';

const FormulaCard = ({ title, formula, description, example }) => {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <Title style={styles.title}>{title}</Title>
        <View style={styles.formulaContainer}>
          <Text style={styles.formula}>{formula}</Text>
        </View>
        {description && (
          <Paragraph style={styles.description}>{description}</Paragraph>
        )}
        {example && (
          <View style={styles.exampleContainer}>
            <Text style={styles.exampleTitle}>Example:</Text>
            <Text style={styles.example}>{example}</Text>
          </View>
        )}
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    elevation: 2,
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  formulaContainer: {
    backgroundColor: '#f0f8ff',
    padding: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  formula: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    marginBottom: 8,
  },
  exampleContainer: {
    marginTop: 8,
  },
  exampleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  example: {
    fontSize: 14,
    fontStyle: 'italic',
  },
});

export default FormulaCard;