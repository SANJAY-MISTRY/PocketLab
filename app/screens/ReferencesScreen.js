import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Animated, FlatList, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const tableCategories = [
  {
    id: 'dna',
    title: 'DNA',
    subtitle: 'Ladders, Agarose %, Running fronts, Purity, Degenerate Bases, etc.',
    icon: 'git-network',
    color: '#E91E63',
    data: {
      ladders: [
        { name: '1kb DNA Ladder', sizes: '250, 500, 750, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 8000, 10000 bp' },
        { name: '100bp DNA Ladder', sizes: '100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1500 bp' },
        { name: 'λ DNA/HindIII', sizes: '125, 564, 831, 947, 1375, 1584, 1904, 2027, 2322, 4361, 6557, 9416, 23130 bp' }
      ],
      agarose: [
        { concentration: '0.5%', separation: '1-30 kb', notes: 'Large fragments' },
        { concentration: '0.7%', separation: '0.8-12 kb', notes: 'Standard' },
        { concentration: '1.0%', separation: '0.5-10 kb', notes: 'Most common' },
        { concentration: '1.2%', separation: '0.4-7 kb', notes: 'Good resolution' },
        { concentration: '1.5%', separation: '0.2-3 kb', notes: 'Small fragments' },
        { concentration: '2.0%', separation: '0.1-2 kb', notes: 'Very small fragments' }
      ],
      purity: [
        { ratio: 'A260/A280', pure: '1.8', contaminated: '< 1.8 (protein)', notes: 'DNA purity indicator' },
        { ratio: 'A260/A230', pure: '2.0-2.2', contaminated: '< 2.0 (salt/organic)', notes: 'Secondary purity check' }
      ]
    }
  },
  {
    id: 'rna',
    title: 'RNA',
    subtitle: 'Ladders, Codon Wheel, Purity, rRNA-Sizes',
    icon: 'git-network',
    color: '#FF9800',
    data: {
      ladders: [
        { name: 'RNA Ladder', sizes: '200, 400, 600, 800, 1000, 1500, 2000, 3000, 4000, 6000 nt' },
        { name: 'Low Range RNA Ladder', sizes: '25, 50, 100, 150, 200, 300, 400, 500 nt' }
      ],
      ribosomal: [
        { organism: 'E. coli', '16S': '1542 nt', '23S': '2904 nt', '5S': '120 nt' },
        { organism: 'Human', '18S': '1869 nt', '28S': '5070 nt', '5.8S': '160 nt', '5S': '121 nt' },
        { organism: 'Yeast', '18S': '1800 nt', '25S': '3392 nt', '5.8S': '158 nt', '5S': '121 nt' }
      ],
      codon: [
        { codon: 'UUU', aa: 'Phe', codon2: 'UUC', aa2: 'Phe' },
        { codon: 'UUA', aa: 'Leu', codon2: 'UUG', aa2: 'Leu' },
        { codon: 'UCU', aa: 'Ser', codon2: 'UCC', aa2: 'Ser' },
        { codon: 'UAU', aa: 'Tyr', codon2: 'UAC', aa2: 'Tyr' },
        { codon: 'UGU', aa: 'Cys', codon2: 'UGC', aa2: 'Cys' }
      ]
    }
  },
  {
    id: 'protein',
    title: 'Protein',
    subtitle: 'Ladders, Amino Acids abbr. and details, SDS PAGE, Fluorochromes',
    icon: 'cellular',
    color: '#2196F3',
    data: {
      ladders: [
        { name: 'Broad Range Protein Ladder', sizes: '2, 3.5, 6, 14, 18, 25, 35, 45, 66, 116, 200 kDa' },
        { name: 'Low Range Protein Ladder', sizes: '3.4, 6.2, 14.4, 17, 26, 36, 45 kDa' },
        { name: 'High Range Protein Ladder', sizes: '19, 25, 37, 50, 75, 100, 150, 250 kDa' }
      ],
      sdspage: [
        { gel: '4-20%', separation: '10-250 kDa', notes: 'Gradient gel, best resolution' },
        { gel: '8%', separation: '40-200 kDa', notes: 'Large proteins' },
        { gel: '10%', separation: '20-150 kDa', notes: 'Most common' },
        { gel: '12%', separation: '15-100 kDa', notes: 'Medium proteins' },
        { gel: '15%', separation: '10-70 kDa', notes: 'Small proteins' },
        { gel: '18%', separation: '5-40 kDa', notes: 'Very small proteins' }
      ],
      fluorochromes: [
        { name: 'FITC', excitation: '495 nm', emission: '519 nm', color: 'Green' },
        { name: 'TRITC', excitation: '550 nm', emission: '570 nm', color: 'Red' },
        { name: 'DAPI', excitation: '358 nm', emission: '461 nm', color: 'Blue' },
        { name: 'GFP', excitation: '395/475 nm', emission: '509 nm', color: 'Green' }
      ]
    }
  },
  {
    id: 'conversions',
    title: 'Conversions',
    subtitle: 'Culture dishes, Cell sizes, Centrifuge configuration, Periodic Table',
    icon: 'swap-horizontal',
    color: '#9C27B0',
    data: {
      dishes: [
        { dish: '6-well', area: '9.6 cm²', volume: '3 mL', cells: '1×10⁶' },
        { dish: '12-well', area: '3.8 cm²', volume: '1 mL', cells: '4×10⁵' },
        { dish: '24-well', area: '1.9 cm²', volume: '0.5 mL', cells: '2×10⁵' },
        { dish: '96-well', area: '0.32 cm²', volume: '0.1 mL', cells: '3×10⁴' },
        { dish: '10 cm', area: '78.5 cm²', volume: '10 mL', cells: '8×10⁶' },
        { dish: '15 cm', area: '176.7 cm²', volume: '25 mL', cells: '2×10⁷' }
      ],
      cellSizes: [
        { cell: 'E. coli', size: '1-2 μm', type: 'Bacteria' },
        { cell: 'Yeast', size: '3-5 μm', type: 'Fungi' },
        { cell: 'HeLa', size: '15-20 μm', type: 'Human cancer' },
        { cell: 'Lymphocyte', size: '6-8 μm', type: 'Human immune' },
        { cell: 'Red blood cell', size: '6-8 μm', type: 'Human blood' },
        { cell: 'Neuron', size: '10-50 μm', type: 'Human nerve' }
      ],
      centrifuge: [
        { speed: '1000 rpm', rcf: '100×g', use: 'Cell pelleting' },
        { speed: '3000 rpm', rcf: '900×g', use: 'Bacteria, large cells' },
        { speed: '5000 rpm', rcf: '2500×g', use: 'Small cells, organelles' },
        { speed: '10000 rpm', rcf: '10000×g', use: 'Protein precipitation' },
        { speed: '15000 rpm', rcf: '22500×g', use: 'DNA/RNA isolation' }
      ]
    }
  },
  {
    id: 'extras',
    title: 'Extras',
    subtitle: 'Utility, Music & Unicorns',
    icon: 'star',
    color: '#4CAF50',
    data: {
      utilities: [
        { tool: 'pH Meter Calibration', range: 'pH 4.0, 7.0, 10.0', notes: 'Standard buffers' },
        { tool: 'Autoclave Cycles', temp: '121°C, 15 psi', time: '15-60 min', notes: 'Sterilization' },
        { tool: 'Freezer Temperatures', '-20°C': 'Short term', '-80°C': 'Long term', 'LN₂': '-196°C' }
      ],
      fun: [
        { item: '🦄 Unicorn', description: 'Mythical lab creature that makes experiments work' },
        { item: '🎵 Lab Playlist', description: 'Background music for productive lab work' },
        { item: '☕ Coffee Calculator', description: 'Essential fuel for late-night experiments' }
      ]
    }
  }
];

const ReferencesScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const scaleAnim = new Animated.Value(1);

  const animatePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const CategoryCard = ({ category }) => (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={[styles.categoryCard, { borderColor: category.color }]}
        onPress={() => {
          setSelectedCategory(category);
          animatePress();
        }}
      >
        <View style={[styles.iconContainer, { backgroundColor: category.color }]}>
          <Ionicons name={category.icon} size={32} color="#FFFFFF" />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{category.title}</Text>
          <Text style={styles.cardSubtitle}>{category.subtitle}</Text>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );

  const renderTableData = (data, subcategory) => {
    switch (subcategory) {
      case 'ladders':
        return (
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.tableRow}>
                <Text style={styles.tableName}>{item.name}</Text>
                <Text style={styles.tableData}>{item.sizes}</Text>
              </View>
            )}
          />
        );
      
      case 'agarose':
        return (
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.tableRow}>
                <Text style={styles.tableName}>{item.concentration}</Text>
                <Text style={styles.tableData}>{item.separation}</Text>
                <Text style={styles.tableNotes}>{item.notes}</Text>
              </View>
            )}
          />
        );
      
      case 'dishes':
        return (
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.tableRow}>
                <Text style={styles.tableName}>{item.dish}</Text>
                <Text style={styles.tableData}>Area: {item.area}</Text>
                <Text style={styles.tableData}>Volume: {item.volume}</Text>
                <Text style={styles.tableData}>Cells: {item.cells}</Text>
              </View>
            )}
          />
        );
      
      default:
        return (
          <FlatList
            data={data}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={styles.tableRow}>
                {Object.entries(item).map(([key, value]) => (
                  <Text key={key} style={styles.tableData}>
                    {key}: {value}
                  </Text>
                ))}
              </View>
            )}
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {tableCategories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </ScrollView>

      {/* Category Detail Modal */}
      <Modal
        visible={!!selectedCategory}
        animationType="slide"
        onRequestClose={() => setSelectedCategory(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setSelectedCategory(null)}>
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>{selectedCategory?.title}</Text>
            <View style={{ width: 24 }} />
          </View>
          
          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {selectedCategory?.data && Object.entries(selectedCategory.data).map(([key, value]) => (
              <TouchableOpacity
                key={key}
                style={[styles.subcategoryCard, { borderColor: selectedCategory.color }]}
                onPress={() => setSelectedSubcategory({ key, data: value, category: selectedCategory })}
              >
                <Text style={[styles.subcategoryTitle, { color: selectedCategory.color }]}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Text>
                <Text style={styles.subcategoryCount}>{value.length} entries</Text>
                <Ionicons name="chevron-forward" size={20} color="#AAAAAA" />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </Modal>

      {/* Subcategory Detail Modal */}
      <Modal
        visible={!!selectedSubcategory}
        animationType="slide"
        onRequestClose={() => setSelectedSubcategory(null)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setSelectedSubcategory(null)}>
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              {selectedSubcategory?.key.charAt(0).toUpperCase() + selectedSubcategory?.key.slice(1)}
            </Text>
            <View style={{ width: 24 }} />
          </View>
          
          <View style={styles.modalContent}>
            {selectedSubcategory && renderTableData(selectedSubcategory.data, selectedSubcategory.key)}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  categoryCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#AAAAAA',
    lineHeight: 20,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#121212',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333333',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  subcategoryCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  subcategoryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  subcategoryCount: {
    fontSize: 14,
    color: '#AAAAAA',
    marginRight: 8,
  },
  tableRow: {
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 16,
    marginBottom: 8,
  },
  tableName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  tableData: {
    fontSize: 14,
    color: '#4CAF50',
    marginBottom: 2,
    fontFamily: 'monospace',
  },
  tableNotes: {
    fontSize: 12,
    color: '#AAAAAA',
    fontStyle: 'italic',
    marginTop: 4,
  },
});

export default ReferencesScreen;
