import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Title, Card, Paragraph, List, Searchbar, Divider } from 'react-native-paper';
import protocols from '../data/protocols';

const ProtocolsScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filteredProtocols = protocols.filter(protocol => 
    protocol.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    protocol.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const renderProtocol = ({ item }) => {
    const isExpanded = expandedId === item.id;
    
    return (
      <Card 
        style={styles.card} 
        onPress={() => toggleExpand(item.id)}
      >
        <Card.Title 
          title={item.title} 
          subtitle={item.description}
        />
        {isExpanded && (
          <Card.Content>
            <Divider style={styles.divider} />
            <Title style={styles.sectionTitle}>Materials</Title>
            <FlatList
              data={item.materials}
              keyExtractor={(item, index) => `material-${index}`}
              renderItem={({ item }) => (
                <List.Item
                  title={item}
                  left={props => <List.Icon {...props} icon="checkbox-blank-circle" />}
                />
              )}
              scrollEnabled={false}
            />
            
            <Title style={styles.sectionTitle}>Steps</Title>
            <FlatList
              data={item.steps}
              keyExtractor={(item, index) => `step-${index}`}
              renderItem={({ item, index }) => (
                <List.Item
                  title={item}
                  left={props => <List.Icon {...props} icon="numeric" />}
                  titleNumberOfLines={3}
                />
              )}
              scrollEnabled={false}
            />
          </Card.Content>
        )}
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Laboratory Protocols</Title>
      </View>
      
      <Searchbar
        placeholder="Search protocols"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
      />
      
      <FlatList
        data={filteredProtocols}
        renderItem={renderProtocol}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />
    </View>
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
  searchBar: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  listContainer: {
    padding: 16,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  divider: {
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    marginTop: 10,
    marginBottom: 5,
  },
});

export default ProtocolsScreen;