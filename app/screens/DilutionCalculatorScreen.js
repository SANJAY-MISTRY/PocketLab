import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const DilutionCalculatorScreen = ({ navigation }) => {
  const [stockConcentration, setStockConcentration] = useState('');
  const [stockUnit, setStockUnit] = useState('M');
  const [finalVolume, setFinalVolume] = useState('');
  const [finalVolumeUnit, setFinalVolumeUnit] = useState('L');
  const [desiredConcentration, setDesiredConcentration] = useState('');
  const [desiredUnit, setDesiredUnit] = useState('M');
  const [result, setResult] = useState(null);

  const concentrationUnits = ['M', 'mM', 'μM', 'nM', '%'];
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

  const InputField = ({ label, value, onChangeText, unit, onUnitChange, unitOptions, placeholder }) => (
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
        <UnitSelector
          value={unit}
          onSelect={onUnitChange}
          options={unitOptions}
          label=""
        />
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
        case '%': return numValue / 100;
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
    if (!stockConcentration || !finalVolume || !desiredConcentration) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const C1 = convertToBaseUnit(stockConcentration, stockUnit, 'concentration');
      const C2 = convertToBaseUnit(desiredConcentration, desiredUnit, 'concentration');
      const V2 = convertToBaseUnit(finalVolume, finalVolumeUnit, 'volume');

      // C1V1 = C2V2, solve for V1
      const V1 = (C2 * V2) / C1;

      // Convert back to appropriate units for display
      let stockVolumeNeeded = V1;
      let stockVolumeUnit = 'L';
      
      if (V1 < 0.001) {
        stockVolumeNeeded = V1 * 1000000;
        stockVolumeUnit = 'μL';
      } else if (V1 < 1) {
        stockVolumeNeeded = V1 * 1000;
        stockVolumeUnit = 'mL';
      }

      const solventVolume = V2 - V1;
      let solventVolumeDisplay = solventVolume;
      let solventUnit = 'L';
      
      if (solventVolume < 0.001) {
        solventVolumeDisplay = solventVolume * 1000000;
        solventUnit = 'μL';
      } else if (solventVolume < 1) {
        solventVolumeDisplay = solventVolume * 1000;
        solventUnit = 'mL';
      }

      setResult({
        stockVolume: stockVolumeNeeded.toFixed(3),
        stockUnit: stockVolumeUnit,
        solventVolume: solventVolumeDisplay.toFixed(3),
        solventUnit: solventUnit
      });
    } catch (error) {
      Alert.alert('Error', 'Invalid input values');
    }
  };

  const reset = () => {
    setStockConcentration('');
    setFinalVolume('');
    setDesiredConcentration('');
    setResult(null);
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
          <Text style={styles.title}>Dilution Calculator</Text>
          <Text style={styles.subtitle}>Calculate C₁V₁ = C₂V₂ dilutions</Text>
          
          <InputField
          label="Stock concentration"
          value={stockConcentration}
          onChangeText={setStockConcentration}
          unit={stockUnit}
          onUnitChange={setStockUnit}
          unitOptions={concentrationUnits}
          placeholder="Enter concentration"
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
              <Text style={styles.resultLabel}>Stock solution needed:</Text>
              <Text style={styles.resultValue}>{result.stockVolume} {result.stockUnit}</Text>
            </View>
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Solvent to add:</Text>
              <Text style={styles.resultValue}>{result.solventVolume} {result.solventUnit}</Text>
            </View>
          </View>
        )}

        <View style={styles.formulaContainer}>
          <Text style={styles.formulaTitle}>Dilution Formula</Text>
          <Text style={styles.formulaText}>C₁V₁ = C₂V₂</Text>
          <Text style={styles.formulaDescription}>
            Where C₁ = initial concentration, V₁ = initial volume,{'\n'}
            C₂ = final concentration, V₂ = final volume
          </Text>
        </View>

        <View style={styles.illustrationContainer}>
          <View style={styles.beaker}>
            <View style={styles.liquid}></View>
            <View style={styles.pipette}></View>
          </View>
        </View>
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
    alignItems: 'flex-end',
    gap: 12,
  },
  textInput: {
    flex: 1,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#333333',
    minHeight: 56,
  },
  unitContainer: {
    position: 'relative',
  },
  unitSelector: {
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minWidth: 100,
    minHeight: 56,
    borderWidth: 1,
    borderColor: '#333333',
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
    marginVertical: 32,
    gap: 16,
  },
  calculateButton: {
    flex: 1,
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    minHeight: 56,
    justifyContent: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  resetButton: {
    flex: 1,
    backgroundColor: 'transparent',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4CAF50',
    minHeight: 56,
    justifyContent: 'center',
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
  formulaContainer: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#333333',
    alignItems: 'center',
  },
  formulaTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 12,
  },
  formulaText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
    fontFamily: 'monospace',
  },
  formulaDescription: {
    fontSize: 14,
    color: '#AAAAAA',
    textAlign: 'center',
    lineHeight: 20,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  beaker: {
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
    height: '60%',
    backgroundColor: 'rgba(76, 175, 80, 0.3)',
    borderRadius: 4,
  },
  pipette: {
    position: 'absolute',
    top: -20,
    right: -10,
    width: 4,
    height: 40,
    backgroundColor: '#4CAF50',
    borderRadius: 2,
  },
});

export default DilutionCalculatorScreen;
