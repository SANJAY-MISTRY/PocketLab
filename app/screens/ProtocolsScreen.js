import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const protocols = [
  {
    id: '1',
    title: 'DNA Extraction',
    category: 'Molecular Biology',
    duration: '2-3 hours',
    difficulty: 'Intermediate',
    icon: 'git-network',
    color: '#E91E63',
    steps: [
      'Collect tissue sample (10-20mg) in sterile tube',
      'Add 180μL Buffer ATL and mix thoroughly',
      'Add 20μL proteinase K, mix by vortexing',
      'Incubate at 56°C for 1-3 hours until completely lysed',
      'Add 200μL Buffer AL, mix thoroughly by vortexing',
      'Add 200μL ethanol (96-100%), mix by vortexing',
      'Pipette mixture into DNeasy Mini spin column',
      'Centrifuge at 6000g for 1 min, discard flow-through',
      'Add 500μL Buffer AW1, centrifuge at 6000g for 1 min',
      'Add 500μL Buffer AW2, centrifuge at 20000g for 3 min',
      'Place column in new tube, add 200μL Buffer AE',
      'Incubate at room temperature for 1 min',
      'Centrifuge at 6000g for 1 min to elute DNA'
    ],
    materials: [
      'DNeasy Blood & Tissue Kit',
      'Proteinase K',
      'Ethanol (96-100%)',
      '1.5mL microcentrifuge tubes',
      'Pipettes and tips'
    ]
  },
  {
    id: '2',
    title: 'PCR Setup',
    category: 'Molecular Biology',
    duration: '30 minutes',
    difficulty: 'Beginner',
    icon: 'flask',
    color: '#4CAF50',
    steps: [
      'Thaw all reagents on ice',
      'Prepare master mix in sterile tube',
      'Add 12.5μL 2X PCR Master Mix per reaction',
      'Add 1μL forward primer (10μM)',
      'Add 1μL reverse primer (10μM)',
      'Add 1-100ng template DNA',
      'Add nuclease-free water to 25μL total volume',
      'Mix gently and centrifuge briefly',
      'Transfer to PCR tubes or plate',
      'Place in thermal cycler',
      'Run PCR program: 95°C 3min, then 35 cycles of (95°C 30s, 55°C 30s, 72°C 1min), final 72°C 5min'
    ],
    materials: [
      '2X PCR Master Mix',
      'Forward and reverse primers',
      'Template DNA',
      'Nuclease-free water',
      'PCR tubes or 96-well plate',
      'Pipettes and tips'
    ]
  },
  {
    id: '3',
    title: 'Western Blot',
    category: 'Protein Analysis',
    duration: '6-8 hours',
    difficulty: 'Advanced',
    icon: 'analytics',
    color: '#FF9800',
    steps: [
      'Prepare protein samples in loading buffer',
      'Heat samples at 95°C for 5 minutes',
      'Load samples onto SDS-PAGE gel',
      'Run electrophoresis at 120V for 1-2 hours',
      'Transfer proteins to PVDF membrane',
      'Block membrane with 5% milk for 1 hour',
      'Incubate with primary antibody overnight at 4°C',
      'Wash 3x with TBST for 10 minutes each',
      'Incubate with secondary antibody for 1 hour',
      'Wash 3x with TBST for 10 minutes each',
      'Apply ECL substrate and image'
    ],
    materials: [
      'SDS-PAGE gel',
      'PVDF membrane',
      'Primary antibody',
      'Secondary antibody',
      'ECL substrate',
      'Blocking buffer (5% milk)',
      'TBST wash buffer'
    ]
  },
  {
    id: '4',
    title: 'Cell Culture Passage',
    category: 'Cell Biology',
    duration: '45 minutes',
    difficulty: 'Beginner',
    icon: 'cellular',
    color: '#9C27B0',
    steps: [
      'Warm media and trypsin to 37°C',
      'Examine cells under microscope',
      'Remove old media from flask',
      'Rinse cells with sterile PBS',
      'Add 2mL trypsin-EDTA to T75 flask',
      'Incubate at 37°C for 2-5 minutes',
      'Tap flask to detach cells',
      'Add 8mL complete media to neutralize trypsin',
      'Transfer to 15mL tube and centrifuge 5 min at 300g',
      'Remove supernatant and resuspend pellet',
      'Count cells using hemocytometer',
      'Seed new flasks at appropriate density'
    ],
    materials: [
      'Cell culture media',
      'Trypsin-EDTA',
      'Sterile PBS',
      'T75 culture flasks',
      '15mL centrifuge tubes',
      'Hemocytometer'
    ]
  },
  {
    id: '5',
    title: 'Buffer Preparation',
    category: 'General Lab',
    duration: '30 minutes',
    difficulty: 'Beginner',
    icon: 'beaker',
    color: '#2196F3',
    steps: [
      'Calculate required amounts of each component',
      'Use analytical balance for accurate weighing',
      'Add components to beaker with ~80% final volume water',
      'Stir until completely dissolved',
      'Adjust pH using HCl or NaOH as needed',
      'Transfer to volumetric flask',
      'Add water to reach final volume',
      'Mix thoroughly by inversion',
      'Filter sterilize if required',
      'Store at appropriate temperature'
    ],
    materials: [
      'Buffer components',
      'Distilled water',
      'pH meter or pH strips',
      'HCl and NaOH for pH adjustment',
      'Volumetric flask',
      'Magnetic stirrer'
    ]
  }
];

const ProtocolsScreen = () => {
  const [selectedProtocol, setSelectedProtocol] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);

  const ProtocolCard = ({ protocol }) => (
    <TouchableOpacity
      style={[styles.protocolCard, { borderColor: protocol.color }]}
      onPress={() => setSelectedProtocol(protocol)}
    >
      <View style={[styles.iconContainer, { backgroundColor: protocol.color }]}>
        <Ionicons name={protocol.icon} size={28} color="#FFFFFF" />
      </View>
      <View style={styles.protocolContent}>
        <Text style={styles.protocolTitle}>{protocol.title}</Text>
        <Text style={styles.protocolCategory}>{protocol.category}</Text>
        <View style={styles.protocolMeta}>
          <View style={styles.metaItem}>
            <Ionicons name="time" size={14} color="#AAAAAA" />
            <Text style={styles.metaText}>{protocol.duration}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="bar-chart" size={14} color="#AAAAAA" />
            <Text style={styles.metaText}>{protocol.difficulty}</Text>
          </View>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#AAAAAA" />
    </TouchableOpacity>
  );

  const ProtocolDetail = ({ protocol, onClose }) => (
    <Modal visible={!!protocol} animationType="slide" onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={onClose}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>{protocol?.title}</Text>
          <View style={{ width: 24 }} />
        </View>

        <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
          <View style={styles.protocolInfo}>
            <View style={styles.infoRow}>
              <Ionicons name="time" size={16} color="#4CAF50" />
              <Text style={styles.infoText}>Duration: {protocol?.duration}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="bar-chart" size={16} color="#4CAF50" />
              <Text style={styles.infoText}>Difficulty: {protocol?.difficulty}</Text>
            </View>
            <View style={styles.infoRow}>
              <Ionicons name="folder" size={16} color="#4CAF50" />
              <Text style={styles.infoText}>Category: {protocol?.category}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Materials Needed</Text>
          <View style={styles.materialsList}>
            {protocol?.materials.map((material, index) => (
              <View key={index} style={styles.materialItem}>
                <Ionicons name="checkmark-circle" size={16} color="#4CAF50" />
                <Text style={styles.materialText}>{material}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.sectionTitle}>Protocol Steps</Text>
          <View style={styles.stepsList}>
            {protocol?.steps.map((step, index) => (
              <View key={index} style={[styles.stepItem, currentStep === index && styles.activeStep]}>
                <View style={[styles.stepNumber, currentStep === index && styles.activeStepNumber]}>
                  <Text style={[styles.stepNumberText, currentStep === index && styles.activeStepNumberText]}>
                    {index + 1}
                  </Text>
                </View>
                <Text style={[styles.stepText, currentStep === index && styles.activeStepText]}>
                  {step}
                </Text>
              </View>
            ))}
          </View>

          <View style={styles.navigationButtons}>
            <TouchableOpacity
              style={[styles.navButton, currentStep === 0 && styles.disabledButton]}
              onPress={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
            >
              <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
              <Text style={styles.navButtonText}>Previous</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.resetButton}
              onPress={() => setCurrentStep(0)}
            >
              <Ionicons name="refresh" size={20} color="#4CAF50" />
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.navButton, currentStep === protocol?.steps.length - 1 && styles.disabledButton]}
              onPress={() => setCurrentStep(Math.min(protocol?.steps.length - 1, currentStep + 1))}
              disabled={currentStep === protocol?.steps.length - 1}
            >
              <Text style={styles.navButtonText}>Next</Text>
              <Ionicons name="chevron-forward" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );

  const categories = [...new Set(protocols.map(p => p.category))];

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {categories.map(category => (
          <View key={category} style={styles.categorySection}>
            <Text style={styles.categoryTitle}>{category}</Text>
            {protocols
              .filter(protocol => protocol.category === category)
              .map(protocol => (
                <ProtocolCard key={protocol.id} protocol={protocol} />
              ))}
          </View>
        ))}
      </ScrollView>

      <ProtocolDetail
        protocol={selectedProtocol}
        onClose={() => {
          setSelectedProtocol(null);
          setCurrentStep(0);
        }}
      />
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
  categorySection: {
    marginBottom: 24,
  },
  categoryTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  protocolCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  protocolContent: {
    flex: 1,
  },
  protocolTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  protocolCategory: {
    fontSize: 14,
    color: '#AAAAAA',
    marginBottom: 8,
  },
  protocolMeta: {
    flexDirection: 'row',
    gap: 16,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#AAAAAA',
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
  protocolInfo: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  infoText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
    marginTop: 8,
  },
  materialsList: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  materialItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  materialText: {
    fontSize: 14,
    color: '#FFFFFF',
    flex: 1,
  },
  stepsList: {
    marginBottom: 24,
  },
  stepItem: {
    flexDirection: 'row',
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  activeStep: {
    backgroundColor: '#1A2E1A',
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#333333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  activeStepNumber: {
    backgroundColor: '#4CAF50',
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  activeStepNumberText: {
    color: '#FFFFFF',
  },
  stepText: {
    fontSize: 16,
    color: '#FFFFFF',
    flex: 1,
    lineHeight: 24,
  },
  activeStepText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  navButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  disabledButton: {
    backgroundColor: '#666666',
  },
  navButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: 'transparent',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  resetButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ProtocolsScreen;
