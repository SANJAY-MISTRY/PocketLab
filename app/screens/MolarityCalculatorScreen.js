import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const MolarityCalculatorScreen = ({ navigation }) => {
  const [molecularMass, setMolecularMass] = useState('');
  const [finalVolume, setFinalVolume] = useState('');
  const [finalVolumeUnit, setFinalVolumeUnit] = useState('L');
  const [desiredConcentration, setDesiredConcentration] = useState('');
  const [desiredUnit, setDesiredUnit] = useState('M');
  const [result, setResult] = useState(null);
  const [showPeriodicTable, setShowPeriodicTable] = useState(false);

  const concentrationUnits = ['M', 'mM', 'μM', 'nM'];
  const volumeUnits = ['L', 'mL', 'μL'];

  // Common compounds for quick selection
  const commonCompounds = [
    { name: 'NaCl', mass: 58.44 },
    { name: 'KCl', mass: 74.55 },
    { name: 'CaCl₂', mass: 110.98 },
    { name: 'MgSO₄', mass: 120.37 },
    { name: 'Glucose', mass: 180.16 },
    { name: 'Sucrose', mass: 342.30 },
    { name: 'EDTA', mass: 292.24 },
    { name: 'Tris', mass: 121.14 },
  ];

  const UnitSelector = ({ value, onSelect, options, label }) => {
    const [showOptions, setShowOptions] = useState(false);

    return (
      <View style={styles.unitContainer}>
        <Text style={styles.unitLabel}>{label}</Text>
        <TouchableOpacity
          style={styles.unitSelector}
          onPress={() => setShowOptions(!showOptions)}
        >
          <Text style={styles.unitText}>{value}</Text>
          <Ionicons name={showOptions ? "chevron-up" : "chevron-down"} size={20} color="#AAAAAA" />
        </TouchableOpacity>
        {showOptions && (
          <View style={styles.optionsContainer}>
            {options.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.option}
                onPress={() => {
                  onSelect(option);
                  setShowOptions(false);
                }}
              >
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  };

  const InputField = ({ label, value, onChangeText, unit, onUnitChange, unitOptions, placeholder, showButton = false, buttonText, onButtonPress }) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.textInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#666666"
          keyboardType="numeric"
        />
        {showButton && (
          <TouchableOpacity style={styles.periodicButton} onPress={onButtonPress}>
            <Text style={styles.periodicButtonText}>{buttonText}</Text>
          </TouchableOpacity>
        )}
        {unitOptions && (
          <UnitSelector
            value={unit}
            onSelect={onUnitChange}
            options={unitOptions}
            label=""
          />
        )}
      </View>
    </View>
  );

  const convertToBaseUnit = (value, unit, type) => {
    const numValue = parseFloat(value);
    if (type === 'concentration') {
      switch (unit) {
        case 'M': return numValue;
        case 'mM': return numValue / 1000;
        case 'μM': return numValue / 1000000;
        case 'nM': return numValue / 1000000000;
        default: return numValue;
      }
    } else if (type === 'volume') {
      switch (unit) {
        case 'L': return numValue;
        case 'mL': return numValue / 1000;
        case 'μL': return numValue / 1000000;
        default: return numValue;
      }
    }
    return numValue;
  };

  const calculate = () => {
    if (!molecularMass || !finalVolume || !desiredConcentration) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const MW = parseFloat(molecularMass); // g/mol
      const concentration = convertToBaseUnit(desiredConcentration, desiredUnit, 'concentration'); // M
      const volume = convertToBaseUnit(finalVolume, finalVolumeUnit, 'volume'); // L

      // Calculate mass needed: mass = Molarity × Volume × Molecular Weight
      const massNeeded = concentration * volume * MW; // grams

      // Convert to appropriate units for display
      let displayMass = massNeeded;
      let massUnit = 'g';
      
      if (massNeeded < 0.001) {
        displayMass = massNeeded * 1000000;
        massUnit = 'μg';
      } else if (massNeeded < 1) {
        displayMass = massNeeded * 1000;
        massUnit = 'mg';
      }

      setResult({
        mass: displayMass.toFixed(3),
        unit: massUnit,
        moles: (concentration * volume).toFixed(6)
      });
    } catch (error) {
      Alert.alert('Error', 'Invalid input values');
    }
  };

  const reset = () => {
    setMolecularMass('');
    setFinalVolume('');
    setDesiredConcentration('');
    setResult(null);
  };

  const selectCompound = (compound) => {
    setMolecularMass(compound.mass.toString());
    setShowPeriodicTable(false);
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        <Text style={styles.backButtonText}>Back</Text>
      </TouchableOpacity>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Text style={styles.title}>Mass/Molarity Calculator</Text>
          <Text style={styles.subtitle}>Calculate mass needed for desired molarity</Text>
          
          <InputField
          label="Molecular Mass"
          value={molecularMass}
          onChangeText={setMolecularMass}
          placeholder="Enter molecular mass"
          showButton={true}
          buttonText="Periodic Table"
          onButtonPress={() => setShowPeriodicTable(true)}
        />

        <InputField
          label="Desired final volume"
          value={finalVolume}
          onChangeText={setFinalVolume}
          unit={finalVolumeUnit}
          onUnitChange={setFinalVolumeUnit}
          unitOptions={volumeUnits}
          placeholder="Enter volume"
        />

        <InputField
          label="Desired concentration"
          value={desiredConcentration}
          onChangeText={setDesiredConcentration}
          unit={desiredUnit}
          onUnitChange={setDesiredUnit}
          unitOptions={concentrationUnits}
          placeholder="Enter concentration"
        />

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.calculateButton} onPress={calculate}>
            <Text style={styles.buttonText}>Calculate</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.resetButton} onPress={reset}>
            <Text style={styles.resetButtonText}>Reset</Text>
          </TouchableOpacity>
        </View>

        {result && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultTitle}>Result:</Text>
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Mass needed:</Text>
              <Text style={styles.resultValue}>{result.mass} {result.unit}</Text>
            </View>
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Moles:</Text>
              <Text style={styles.resultValue}>{result.moles} mol</Text>
            </View>
          </View>
        )}

        <View style={styles.illustrationContainer}>
          <View style={styles.scale}>
            <View style={styles.scaleBase}></View>
            <View style={styles.scalePan}></View>
            <View style={styles.beakerSmall}>
              <View style={styles.liquidSmall}></View>
            </View>
          </View>
        </View>

        {/* Periodic Table Modal */}
        <Modal
          visible={showPeriodicTable}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setShowPeriodicTable(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Common Compounds</Text>
                <TouchableOpacity onPress={() => setShowPeriodicTable(false)}>
                  <Ionicons name="close" size={24} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.compoundsList}>
                {commonCompounds.map((compound, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.compoundItem}
                    onPress={() => selectCompound(compound)}
                  >
                    <Text style={styles.compoundName}>{compound.name}</Text>
                    <Text style={styles.compoundMass}>{compound.mass} g/mol</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    paddingTop: 50,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginLeft: 8,
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#4CAF50',
    textAlign: 'center',
    marginBottom: 30,
    fontStyle: 'italic',
  },
  inputGroup: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
    fontWeight: '500',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#FFFFFF',
    marginRight: 12,
  },
  periodicButton: {
    backgroundColor: '#FF9800',
    borderRadius: 8,
    padding: 16,
    marginRight: 12,
  },
  periodicButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
  unitContainer: {
    position: 'relative',
  },
  unitSelector: {
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: 80,
  },
  unitText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginRight: 8,
  },
  unitLabel: {
    fontSize: 12,
    color: '#AAAAAA',
    marginBottom: 4,
  },
  optionsContainer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    marginTop: 4,
    zIndex: 1000,
    elevation: 5,
  },
  option: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#444444',
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginVertical: 24,
  },
  calculateButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginRight: 8,
  },
  resetButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#4CAF50',
    marginLeft: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resetButtonText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 12,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  resultLabel: {
    fontSize: 16,
    color: '#AAAAAA',
  },
  resultValue: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  illustrationContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  scale: {
    alignItems: 'center',
    position: 'relative',
  },
  scaleBase: {
    width: 100,
    height: 20,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
  },
  scalePan: {
    width: 60,
    height: 8,
    backgroundColor: '#4CAF50',
    borderRadius: 4,
    marginTop: -4,
  },
  beakerSmall: {
    width: 40,
    height: 50,
    borderWidth: 2,
    borderColor: '#4CAF50',
    borderRadius: 4,
    marginTop: 10,
    justifyContent: 'flex-end',
  },
  liquidSmall: {
    width: '100%',
    height: '70%',
    backgroundColor: 'rgba(76, 175, 80, 0.3)',
    borderRadius: 2,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 20,
    width: '90%',
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  compoundsList: {
    maxHeight: 400,
  },
  compoundItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    marginBottom: 8,
  },
  compoundName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  compoundMass: {
    fontSize: 14,
    color: '#AAAAAA',
  },
});

export default MolarityCalculatorScreen;
