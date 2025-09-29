import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { List, Searchbar, Title, Divider } from 'react-native-paper';

// Sample protocols data
const protocols = [
  {
    id: '1',
    title: 'DNA Extraction',
    steps: [
      'Collect sample and place in microcentrifuge tube',
      'Add lysis buffer and incubate at 56°C for 1 hour',
      'Add isopropanol and centrifuge at 12,000 rpm for 10 minutes',
      'Wash pellet with 70% ethanol',
      'Air dry and resuspend in TE buffer'
    ]
  },
  {
    id: '2',
    title: 'PCR Setup',
    steps: [
      'Prepare master mix with buffer, dNTPs, primers, and polymerase',
      'Add template DNA to each reaction tube',
      'Run thermal cycling: 95°C 5min, then 30 cycles of (95°C 30s, 55°C 30s, 72°C 1min)',
      'Final extension at 72°C for 10 minutes',
      'Hold at 4°C'
    ]
  },
  {
    id: '3',
    title: 'Protein Quantification (Bradford)',
    steps: [
      'Prepare BSA standards (0-1 mg/mL)',
      'Add 5 μL of sample or standard to microplate wells',
      'Add 250 μL of Bradford reagent to each well',
      'Incubate for 5 minutes at room temperature',
      'Measure absorbance at 595 nm'
    ]
  }
];

export default function ProtocolsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredProtocols = protocols.filter(protocol => 
    protocol.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePress = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <ScrollView style={styles.container}>
      <Title style={styles.title}>Lab Protocols</Title>
      
      <Searchbar
        placeholder="Search protocols"
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
      />
      
      {filteredProtocols.map(protocol => (
        <List.Accordion
          key={protocol.id}
          title={protocol.title}
          expanded={expandedId === protocol.id}
          onPress={() => handlePress(protocol.id)}
          style={styles.accordion}
        >
          {protocol.steps.map((step, index) => (
            <List.Item
              key={index}
              title={`${index + 1}. ${step}`}
              style={styles.step}
            />
          ))}
        </List.Accordion>
      ))}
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
  searchBar: {
    marginBottom: 16,
  },
  accordion: {
    backgroundColor: '#f5f5f5',
    marginBottom: 8,
  },
  step: {
    paddingLeft: 16,
  },
});