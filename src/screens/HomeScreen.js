import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, Paragraph, useTheme } from 'react-native-paper';

const HomeScreen = ({ navigation }) => {
  const theme = useTheme();

  const sections = [
    {
      title: 'Calculators',
      description: 'Scientific calculators for lab work',
      onPress: () => navigation.navigate('Calculators'),
      icon: 'calculator',
    },
    {
      title: 'Lab Timers',
      description: 'Set and manage multiple experiment timers',
      onPress: () => navigation.navigate('Timers'),
      icon: 'timer',
    },
    {
      title: 'Protocols',
      description: 'Step-by-step laboratory protocols',
      onPress: () => navigation.navigate('Protocols'),
      icon: 'file-document',
    },
    {
      title: 'Reference Tables',
      description: 'Quick access to scientific data',
      onPress: () => navigation.navigate('References'),
      icon: 'table',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Lab.Hacks</Title>
        <Paragraph style={styles.subtitle}>Your Scientific Laboratory Toolkit</Paragraph>
      </View>

      <View style={styles.cardsContainer}>
        {sections.map((section, index) => (
          <Card 
            key={index} 
            style={styles.card} 
            onPress={section.onPress}
          >
            <Card.Title 
              title={section.title} 
              left={(props) => <Card.Cover {...props} source={{ uri: `https://via.placeholder.com/60?text=${section.icon}` }} style={styles.cardIcon} />} 
            />
            <Card.Content>
              <Paragraph>{section.description}</Paragraph>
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
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
    marginTop: 5,
  },
  cardsContainer: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});

export default HomeScreen;