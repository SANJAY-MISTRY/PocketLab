import React from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { Card, Title, Paragraph, Button, useTheme } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  
  return (
    <ScrollView style={styles.container}>
      <Card style={styles.welcomeCard}>
        <Card.Content>
          <Title style={styles.title}>Welcome to PocketLab</Title>
          <Paragraph style={styles.paragraph}>
            Your pocket scientific laboratory assistant
          </Paragraph>
        </Card.Content>
        <Card.Cover source={{ uri: 'https://picsum.photos/700/300?science' }} />
      </Card>
      
      <View style={styles.buttonContainer}>
        <Button 
          mode="contained" 
          style={styles.button}
          onPress={() => router.push('/(tabs)/calculators')}>
          Scientific Calculators
        </Button>
        
        <Button 
          mode="contained" 
          style={styles.button}
          onPress={() => router.push('/(tabs)/timers')}>
          Lab Timers
        </Button>
        
        <Button 
          mode="contained" 
          style={styles.button}
          onPress={() => router.push('/(tabs)/protocols')}>
          Lab Protocols
        </Button>
        
        <Button 
          mode="contained" 
          style={styles.button}
          onPress={() => router.push('/(tabs)/references')}>
          Scientific References
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  welcomeCard: {
    marginBottom: 20,
    elevation: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  paragraph: {
    fontSize: 16,
    marginTop: 8,
  },
  buttonContainer: {
    gap: 12,
  },
  button: {
    marginVertical: 6,
    paddingVertical: 8,
  },
});
