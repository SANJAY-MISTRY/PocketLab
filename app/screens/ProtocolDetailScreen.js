import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

const ProtocolDetailScreen = ({ route }) => {
  const { protocol } = route.params;

  const renderStep = ({ item, index }) => (
    <View style={styles.stepContainer}>
      <Text style={styles.stepNumber}>{index + 1}.</Text>
      <Text style={styles.stepText}>{item}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{protocol.title}</Text>
      <FlatList
        data={protocol.steps}
        renderItem={renderStep}
        keyExtractor={(item, index) => index.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#003366',
    marginBottom: 20,
    textAlign: 'center',
  },
  list: {
    paddingHorizontal: 5,
  },
  stepContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    marginVertical: 5,
    alignItems: 'flex-start',
  },
  stepNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#003366',
    marginRight: 10,
  },
  stepText: {
    fontSize: 16,
    color: '#333',
    flexShrink: 1, // Allows text to wrap
  },
});

export default ProtocolDetailScreen;
