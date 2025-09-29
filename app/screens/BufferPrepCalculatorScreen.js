import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const BufferPrepCalculatorScreen = ({ navigation }) => {
  const [bufferType, setBufferType] = useState('Tris-HCl');
  const [concentration, setConcentration] = useState('');
  const [concentrationUnit, setConcentrationUnit] = useState('mM');
  const [volume, setVolume] = useState('');
  const [volumeUnit, setVolumeUnit] = useState('mL');
  const [pH, setPH] = useState('');
  const [result, setResult] = useState(null);
  const [showBufferList, setShowBufferList] = useState(false);

  const bufferSystems = {
    'Tris-HCl': {
      name: 'Tris-HCl',
      molecularWeight: 121.14,
      pKa: 8.06,
      range: '7.0-9.0',
      description: 'Good for biological systems'
    },
    'HEPES': {
      name: 'HEPES',
      molecularWeight: 238.31,
      pKa: 7.55,
      range: '6.8-8.2',
      description: 'Excellent for cell culture'
    },
    'Phosphate': {
      name: 'Phosphate Buffer',
      molecularWeight: 137.99,
      pKa: 7.21,
      range: '6.2-8.2',
      description: 'Common laboratory buffer'
    },
    'MOPS': {
      name: 'MOPS',
      molecularWeight: 209.26,
      pKa: 7.20,
      range: '6.5-7.9',
      description: 'Good for biochemical assays'
    },
    'Bis-Tris': {
      name: 'Bis-Tris',
      molecularWeight: 209.24,
      pKa: 6.46,
      range: '5.8-7.2',
      description: 'Good for protein work'
    },
    'Acetate': {
      name: 'Acetate Buffer',
      molecularWeight: 82.03,
      pKa: 4.76,
      range: '3.6-5.6',
      description: 'Low pH applications'
    }
  };

  const concentrationUnits = ['M', 'mM', 'μM'];
  const volumeUnits = ['L', 'mL', 'μL'];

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

  const InputField = ({ label, value, onChangeText, unit, onUnitChange, unitOptions, placeholder, keyboardType = "numeric" }) => (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.textInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#666666"
          keyboardType={keyboardType}
        />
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
    if (!concentration || !volume || !pH) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const buffer = bufferSystems[bufferType];
      const conc = convertToBaseUnit(concentration, concentrationUnit, 'concentration'); // M
      const vol = convertToBaseUnit(volume, volumeUnit, 'volume'); // L
      const targetPH = parseFloat(pH);

      // Calculate mass needed: mass = Molarity × Volume × Molecular Weight
      const massNeeded = conc * vol * buffer.molecularWeight; // grams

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

      // Calculate Henderson-Hasselbalch ratio
      const ratio = Math.pow(10, targetPH - buffer.pKa);
      const acidPercent = (1 / (1 + ratio)) * 100;
      const basePercent = (ratio / (1 + ratio)) * 100;

      // Check if pH is within recommended range
      const [minPH, maxPH] = buffer.range.split('-').map(parseFloat);
      const pHWarning = targetPH < minPH || targetPH > maxPH;

      setResult({
        mass: displayMass.toFixed(3),
        unit: massUnit,
        moles: (conc * vol).toFixed(6),
        acidPercent: acidPercent.toFixed(1),
        basePercent: basePercent.toFixed(1),
        pHWarning: pHWarning,
        recommendedRange: buffer.range
      });
    } catch (error) {
      Alert.alert('Error', 'Invalid input values');
    }
  };

  const reset = () => {
    setConcentration('');
    setVolume('');
    setPH('');
    setResult(null);
  };

  const selectBuffer = (bufferKey) => {
    setBufferType(bufferKey);
    setShowBufferList(false);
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
          <Text style={styles.title}>Buffer Preparation</Text>

          {/* Buffer Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Buffer System</Text>
            <TouchableOpacity
              style={styles.bufferSelector}
              onPress={() => setShowBufferList(true)}
            >
              <View>
                <Text style={styles.bufferName}>{bufferSystems[bufferType].name}</Text>
                <Text style={styles.bufferInfo}>
                  pKa: {bufferSystems[bufferType].pKa} | Range: {bufferSystems[bufferType].range}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#AAAAAA" />
            </TouchableOpacity>
          </View>

          <InputField
            label="Concentration"
            value={concentration}
            onChangeText={setConcentration}
            unit={concentrationUnit}
            onUnitChange={setConcentrationUnit}
            unitOptions={concentrationUnits}
            placeholder="Enter concentration"
          />

          <InputField
            label="Volume"
            value={volume}
            onChangeText={setVolume}
            unit={volumeUnit}
            onUnitChange={setVolumeUnit}
            unitOptions={volumeUnits}
            placeholder="Enter volume"
          />

          <InputField
            label="Target pH"
            value={pH}
            onChangeText={setPH}
            placeholder="Enter pH (e.g., 7.4)"
            keyboardType="decimal-pad"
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
              <Text style={styles.resultTitle}>Buffer Preparation:</Text>
              
              {result.pHWarning && (
                <View style={styles.warningContainer}>
                  <Ionicons name="warning" size={20} color="#FF9800" />
                  <Text style={styles.warningText}>
                    pH {pH} is outside recommended range ({result.recommendedRange})
                  </Text>
                </View>
              )}
              
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Buffer mass needed:</Text>
                <Text style={styles.resultValue}>{result.mass} {result.unit}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Moles:</Text>
                <Text style={styles.resultValue}>{result.moles} mol</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Acid form:</Text>
                <Text style={styles.resultValue}>{result.acidPercent}%</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Base form:</Text>
                <Text style={styles.resultValue}>{result.basePercent}%</Text>
              </View>
              
              <View style={styles.instructionsContainer}>
                <Text style={styles.instructionsTitle}>Instructions:</Text>
                <Text style={styles.instructionText}>
                  1. Dissolve {result.mass} {result.unit} of {bufferSystems[bufferType].name} in ~80% of final volume
                </Text>
                <Text style={styles.instructionText}>
                  2. Adjust pH to {pH} using HCl or NaOH
                </Text>
                <Text style={styles.instructionText}>
                  3. Make up to final volume with distilled water
                </Text>
              </View>
            </View>
          )}

          {/* Illustration */}
          <View style={styles.illustrationContainer}>
            <View style={styles.bufferIllustration}>
              <View style={styles.flask}>
                <View style={styles.liquid}></View>
                <View style={styles.pHMeter}></View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Buffer Selection Modal */}
      <Modal
        visible={showBufferList}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowBufferList(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Buffer System</Text>
              <TouchableOpacity onPress={() => setShowBufferList(false)}>
                <Ionicons name="close" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.buffersList}>
              {Object.entries(bufferSystems).map(([key, buffer]) => (
                <TouchableOpacity
                  key={key}
                  style={styles.bufferItem}
                  onPress={() => selectBuffer(key)}
                >
                  <View>
                    <Text style={styles.bufferItemName}>{buffer.name}</Text>
                    <Text style={styles.bufferItemInfo}>
                      pKa: {buffer.pKa} | Range: {buffer.range}
                    </Text>
                    <Text style={styles.bufferItemDescription}>{buffer.description}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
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
    marginBottom: 30,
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
  bufferSelector: {
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bufferName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bufferInfo: {
    color: '#AAAAAA',
    fontSize: 12,
    marginTop: 2,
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
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  warningText: {
    color: '#FF9800',
    fontSize: 14,
    marginLeft: 8,
    flex: 1,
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
  instructionsContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 8,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 4,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  bufferIllustration: {
    alignItems: 'center',
  },
  flask: {
    width: 80,
    height: 100,
    borderWidth: 3,
    borderColor: '#4CAF50',
    borderRadius: 8,
    position: 'relative',
    justifyContent: 'flex-end',
  },
  liquid: {
    width: '100%',
    height: '70%',
    backgroundColor: 'rgba(76, 175, 80, 0.3)',
    borderRadius: 4,
  },
  pHMeter: {
    position: 'absolute',
    top: -10,
    right: -20,
    width: 20,
    height: 6,
    backgroundColor: '#FF9800',
    borderRadius: 3,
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
  buffersList: {
    maxHeight: 400,
  },
  bufferItem: {
    padding: 16,
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    marginBottom: 8,
  },
  bufferItemName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  bufferItemInfo: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 2,
  },
  bufferItemDescription: {
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 4,
  },
});

export default BufferPrepCalculatorScreen;
