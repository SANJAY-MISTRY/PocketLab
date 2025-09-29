import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import { Title, Card, Paragraph, List, Searchbar, Divider, Chip } from 'react-native-paper';
import references from '../data/references';
import formulas from '../data/formulas';

const ReferencesScreen = () => {
  const [activeTab, setActiveTab] = useState('formulas');
  
  const renderFormulas = () => (
    <FlatList
      data={formulas}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.formulaTitle}>{item.title}</Title>
            <View style={styles.formulaContainer}>
              <Paragraph style={styles.formula}>{item.formula}</Paragraph>
            </View>
            <Paragraph style={styles.description}>{item.description}</Paragraph>
            {item.example && (
              <View style={styles.exampleContainer}>
                <Paragraph style={styles.exampleTitle}>Example:</Paragraph>
                <Paragraph style={styles.example}>{item.example}</Paragraph>
              </View>
            )}
          </Card.Content>
        </Card>
      )}
      contentContainerStyle={styles.listContainer}
    />
  );

  const renderAminoAcids = () => (
    <Card style={styles.tableCard}>
      <Card.Content>
        <Title style={styles.tableTitle}>Amino Acid Reference</Title>
        <ScrollView horizontal>
          <View>
            <View style={styles.tableHeader}>
              <View style={[styles.tableCell, styles.headerCell, { width: 50 }]}>
                <Paragraph style={styles.headerText}>Code</Paragraph>
              </View>
              <View style={[styles.tableCell, styles.headerCell, { width: 80 }]}>
                <Paragraph style={styles.headerText}>3-Letter</Paragraph>
              </View>
              <View style={[styles.tableCell, styles.headerCell, { width: 120 }]}>
                <Paragraph style={styles.headerText}>Name</Paragraph>
              </View>
              <View style={[styles.tableCell, styles.headerCell, { width: 80 }]}>
                <Paragraph style={styles.headerText}>MW (g/mol)</Paragraph>
              </View>
              <View style={[styles.tableCell, styles.headerCell, { width: 60 }]}>
                <Paragraph style={styles.headerText}>pI</Paragraph>
              </View>
              <View style={[styles.tableCell, styles.headerCell, { width: 100 }]}>
                <Paragraph style={styles.headerText}>Hydrophobic</Paragraph>
              </View>
            </View>
            {references.aminoAcids.map((aa, index) => (
              <View key={aa.code} style={[styles.tableRow, index % 2 === 0 ? styles.evenRow : null]}>
                <View style={[styles.tableCell, { width: 50 }]}>
                  <Paragraph>{aa.code}</Paragraph>
                </View>
                <View style={[styles.tableCell, { width: 80 }]}>
                  <Paragraph>{aa.threeLetter}</Paragraph>
                </View>
                <View style={[styles.tableCell, { width: 120 }]}>
                  <Paragraph>{aa.name}</Paragraph>
                </View>
                <View style={[styles.tableCell, { width: 80 }]}>
                  <Paragraph>{aa.mw}</Paragraph>
                </View>
                <View style={[styles.tableCell, { width: 60 }]}>
                  <Paragraph>{aa.pI}</Paragraph>
                </View>
                <View style={[styles.tableCell, { width: 100 }]}>
                  <Paragraph>{aa.hydrophobic ? 'Yes' : 'No'}</Paragraph>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </Card.Content>
    </Card>
  );

  const renderBuffers = () => (
    <FlatList
      data={references.buffers}
      keyExtractor={(item, index) => `buffer-${index}`}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.bufferTitle}>{item.name}</Title>
            <Paragraph style={styles.bufferPH}>pH: {item.pH}</Paragraph>
            <Divider style={styles.divider} />
            <Title style={styles.recipeTitle}>Recipe:</Title>
            {item.recipe.map((step, index) => (
              <Paragraph key={index} style={styles.recipeStep}>• {step}</Paragraph>
            ))}
            <Title style={styles.usesTitle}>Uses:</Title>
            <Paragraph style={styles.uses}>{item.uses}</Paragraph>
          </Card.Content>
        </Card>
      )}
      contentContainerStyle={styles.listContainer}
    />
  );

  const renderMolecularWeights = () => (
    <Card style={styles.tableCard}>
      <Card.Content>
        <Title style={styles.tableTitle}>Molecular Weights</Title>
        <View style={styles.tableHeader}>
          <View style={[styles.tableCell, styles.headerCell, { flex: 3 }]}>
            <Paragraph style={styles.headerText}>Compound</Paragraph>
          </View>
          <View style={[styles.tableCell, styles.headerCell, { flex: 1 }]}>
            <Paragraph style={styles.headerText}>MW (g/mol)</Paragraph>
          </View>
        </View>
        {references.molecularWeights.map((compound, index) => (
          <View key={index} style={[styles.tableRow, index % 2 === 0 ? styles.evenRow : null]}>
            <View style={[styles.tableCell, { flex: 3 }]}>
              <Paragraph>{compound.name}</Paragraph>
            </View>
            <View style={[styles.tableCell, { flex: 1 }]}>
              <Paragraph>{compound.mw}</Paragraph>
            </View>
          </View>
        ))}
      </Card.Content>
    </Card>
  );

  const renderSafety = () => (
    <FlatList
      data={references.safetyGuidelines}
      keyExtractor={(item, index) => `safety-${index}`}
      renderItem={({ item }) => (
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.safetyTitle}>{item.category}</Title>
            <Divider style={styles.divider} />
            {item.rules.map((rule, index) => (
              <View key={index} style={styles.safetyRule}>
                <List.Icon icon="alert-circle" color="#e74c3c" />
                <Paragraph style={styles.ruleText}>{rule}</Paragraph>
              </View>
            ))}
          </Card.Content>
        </Card>
      )}
      contentContainerStyle={styles.listContainer}
    />
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'formulas':
        return renderFormulas();
      case 'aminoAcids':
        return renderAminoAcids();
      case 'buffers':
        return renderBuffers();
      case 'molecularWeights':
        return renderMolecularWeights();
      case 'safety':
        return renderSafety();
      default:
        return renderFormulas();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Reference Tables</Title>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
        <Chip 
          selected={activeTab === 'formulas'} 
          onPress={() => setActiveTab('formulas')}
          style={styles.chip}
        >
          Formulas
        </Chip>
        <Chip 
          selected={activeTab === 'aminoAcids'} 
          onPress={() => setActiveTab('aminoAcids')}
          style={styles.chip}
        >
          Amino Acids
        </Chip>
        <Chip 
          selected={activeTab === 'buffers'} 
          onPress={() => setActiveTab('buffers')}
          style={styles.chip}
        >
          Buffers
        </Chip>
        <Chip 
          selected={activeTab === 'molecularWeights'} 
          onPress={() => setActiveTab('molecularWeights')}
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
      </ScrollView>
      
      <ScrollView style={styles.contentContainer}>
        {renderContent()}
      </ScrollView>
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
  tabsContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  chip: {
    marginRight: 8,
  },
  contentContainer: {
    flex: 1,
  },
  listContainer: {
    padding: 16,
    paddingTop: 0,
  },
  card: {
    marginBottom: 16,
    elevation: 2,
  },
  formulaTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  formulaContainer: {
    backgroundColor: '#e8f4f8',
    padding: 12,
    borderRadius: 6,
    marginVertical: 8,
  },
  formula: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  description: {
    marginBottom: 8,
  },
  exampleContainer: {
    marginTop: 8,
    backgroundColor: '#f0f0f0',
    padding: 8,
    borderRadius: 4,
  },
  exampleTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  example: {
    fontStyle: 'italic',
  },
  tableCard: {
    margin: 16,
    marginTop: 0,
  },
  tableTitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#2980b9',
  },
  headerCell: {
    backgroundColor: '#2980b9',
  },
  headerText: {
    color: 'white',
    fontWeight: 'bold',
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableCell: {
    padding: 8,
    borderWidth: 0.5,
    borderColor: '#ddd',
  },
  evenRow: {
    backgroundColor: '#f9f9f9',
  },
  bufferTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  bufferPH: {
    fontStyle: 'italic',
    marginBottom: 8,
  },
  divider: {
    marginVertical: 8,
  },
  recipeTitle: {
    fontSize: 16,
    marginTop: 8,
    marginBottom: 4,
  },
  recipeStep: {
    marginLeft: 8,
    marginBottom: 2,
  },
  usesTitle: {
    fontSize: 16,
    marginTop: 8,
    marginBottom: 4,
  },
  uses: {
    fontStyle: 'italic',
  },
  safetyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  safetyRule: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ruleText: {
    flex: 1,
  },
});

export default ReferencesScreen;