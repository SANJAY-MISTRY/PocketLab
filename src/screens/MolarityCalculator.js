import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Card, TextInput, Button, Text, Divider, List, Snackbar } from 'react-native-paper';
import { create, all } from 'mathjs';
import { saveRecentCalculations, loadRecentCalculations } from '../utils/storage';

const math = create(all);

const MolarityCalculator = () => {
  const [molarMass, setMolarMass] = useState('');
  const [concentration, setConcentration] = useState('');
  const [volume, setVolume] = useState('');
  const [mass, setMass] = useState('');
  const [calculationType, setCalculationType] = useState('mass'); // 'mass', 'concentration', or 'volume'
  const [result, setResult] = useState(null);
  const [recentCalculations, setRecentCalculations] = useState([]);
  const [showRecent, setShowRecent] = useState(false);
  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Load recent calculations on component mount
  useEffect(() => {
    const fetchRecentCalculations = async () => {
      const savedCalculations = await loadRecentCalculations();
      if (savedCalculations.length > 0) {
        setRecentCalculations(savedCalculations);
      }
    };
    
    fetchRecentCalculations();
  }, []);

  // Show snackbar message
  const showSnackbar = (message) => {
    setSnackbarMessage(message);
    setSnackbarVisible(true);
  };

  const calculate = () => {
    try {
      if (calculationType === 'mass') {
        // Calculate mass (g) = concentration (mol/L) * volume (L) * molar mass (g/mol)
        if (!concentration || !volume || !molarMass) return;
        
        const calculatedMass = math.multiply(
          math.multiply(
            parseFloat(concentration), 
            parseFloat(volume) / 1000
          ), 
          parseFloat(molarMass)
        );
        
        const result = {
          value: calculatedMass.toFixed(4),
          unit: 'g',
          formula: 'Mass = Concentration × Volume × Molar Mass',
          calculation: `${concentration} mol/L × ${volume} mL × ${molarMass} g/mol = ${calculatedMass.toFixed(4)} g`
        };
        
        setResult(result);
        
        // Save to recent calculations
        saveCalculation(calculatedMass, result.formula, result.calculation);
      } 
      else if (calculationType === 'concentration') {
        // Calculate concentration (mol/L) = mass (g) / (volume (L) * molar mass (g/mol))
        if (!mass || !volume || !molarMass) return;
        
        const calculatedConcentration = math.divide(
          parseFloat(mass),
          math.multiply(
            parseFloat(volume) / 1000, 
            parseFloat(molarMass)
          )
        );
        
        const result = {
          value: calculatedConcentration.toFixed(4),
          unit: 'mol/L',
          formula: 'Concentration = Mass / (Volume × Molar Mass)',
          calculation: `${mass} g / (${volume} mL × ${molarMass} g/mol) = ${calculatedConcentration.toFixed(4)} mol/L`
        };
        
        setResult(result);
        
        // Save to recent calculations
        saveCalculation(calculatedConcentration, result.formula, result.calculation);
      } 
      else if (calculationType === 'volume') {
        // Calculate volume (L) = mass (g) / (concentration (mol/L) * molar mass (g/mol))
        if (!mass || !concentration || !molarMass) return;
        
        const calculatedVolume = math.divide(
          parseFloat(mass),
          math.multiply(
            parseFloat(concentration), 
            parseFloat(molarMass)
          )
        );
        
        // Convert to mL
        const calculatedVolumeML = calculatedVolume * 1000;
        
        const result = {
          value: calculatedVolumeML.toFixed(2),
          unit: 'mL',
          formula: 'Volume = Mass / (Concentration × Molar Mass)',
          calculation: `${mass} g / (${concentration} mol/L × ${molarMass} g/mol) = ${calculatedVolumeML.toFixed(2)} mL`
        };
        
        setResult(result);
        
        // Save to recent calculations
        saveCalculation(calculatedVolumeML, result.formula, result.calculation);
      }
    } catch (error) {
      setResult({
        value: 'Error',
        unit: '',
        formula: '',
        calculation: error.message
      });
      showSnackbar('Error in calculation');
    }
  };
  
  const saveCalculation = (calculatedResult, formulaText, calculationText) => {
    // Save to recent calculations
    const newCalculation = {
      id: Date.now().toString(),
      type: calculationType,
      result: calculatedResult,
      formula: formulaText,
      calculation: calculationText,
      timestamp: new Date().toISOString(),
      inputs: {
        molarMass: parseFloat(molarMass),
        concentration: calculationType !== 'concentration' ? parseFloat(concentration) : null,
        volume: calculationType !== 'volume' ? parseFloat(volume) : null,
        mass: calculationType !== 'mass' ? parseFloat(mass) : null,
      }
    };

    const updatedCalculations = [newCalculation, ...recentCalculations.slice(0, 9)];
    setRecentCalculations(updatedCalculations);
    saveRecentCalculations(updatedCalculations);
    showSnackbar('Calculation saved');
  };

  const clearInputs = () => {
    setMolarMass('');
    setConcentration('');
    setVolume('');
    setMass('');
    setResult(null);
  };
  
  const loadCalculation = (calculation) => {
    setCalculationType(calculation.type);
    setMolarMass(calculation.inputs.molarMass.toString());
    
    if (calculation.inputs.concentration !== null) {
      setConcentration(calculation.inputs.concentration.toString());
    } else {
      setConcentration('');
    }
    
    if (calculation.inputs.volume !== null) {
      setVolume(calculation.inputs.volume.toString());
    } else {
      setVolume('');
    }
    
    if (calculation.inputs.mass !== null) {
      setMass(calculation.inputs.mass.toString());
    } else {
      setMass('');
    }
    
    setResult({
      value: calculation.result.toString(),
      unit: calculation.type === 'mass' ? 'g' : (calculation.type === 'concentration' ? 'mol/L' : 'mL'),
      formula: calculation.formula,
      calculation: calculation.calculation
    });
    
    setShowRecent(false);
    showSnackbar('Calculation loaded');
  };
  
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Title style={styles.title}>Molarity Calculator</Title>
      </View>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.sectionTitle}>What would you like to calculate?</Text>
          <View style={styles.buttonGroup}>
            <Button 
              mode={calculationType === 'mass' ? 'contained' : 'outlined'} 
              onPress={() => setCalculationType('mass')}
              style={styles.typeButton}
            >
              Mass (g)
            </Button>
            <Button 
              mode={calculationType === 'concentration' ? 'contained' : 'outlined'} 
              onPress={() => setCalculationType('concentration')}
              style={styles.typeButton}
            >
              Concentration (M)
            </Button>
            <Button 
              mode={calculationType === 'volume' ? 'contained' : 'outlined'} 
              onPress={() => setCalculationType('volume')}
              style={styles.typeButton}
            >
              Volume (mL)
            </Button>
          </View>

          <TextInput
            label="Molar Mass (g/mol)"
            value={molarMass}
            onChangeText={setMolarMass}
            keyboardType="numeric"
            style={styles.input}
          />

          {calculationType !== 'concentration' && (
            <TextInput
              label="Concentration (mol/L)"
              value={concentration}
              onChangeText={setConcentration}
              keyboardType="numeric"
              style={styles.input}
            />
          )}

          {calculationType !== 'volume' && (
            <TextInput
              label="Volume (mL)"
              value={volume}
              onChangeText={setVolume}
              keyboardType="numeric"
              style={styles.input}
            />
          )}

          {calculationType !== 'mass' && (
            <TextInput
              label="Mass (g)"
              value={mass}
              onChangeText={setMass}
              keyboardType="numeric"
              style={styles.input}
            />
          )}

          <View style={styles.buttonContainer}>
            <Button mode="contained" onPress={calculate} style={styles.button}>
              Calculate
            </Button>
            <Button mode="outlined" onPress={clearInputs} style={styles.button}>
              Clear
            </Button>
          </View>
        </Card.Content>
      </Card>

      {result && (
        <Card style={styles.resultCard}>
          <Card.Content>
            <Text style={styles.sectionTitle}>Result</Text>
            <Divider style={styles.divider} />
            <Text style={styles.resultValue}>{result.value} {result.unit}</Text>
            <Text style={styles.formula}>{result.formula}</Text>
            <Text style={styles.calculation}>{result.calculation}</Text>
          </Card.Content>
        </Card>
      )}
    </ScrollView>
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
  card: {
    margin: 16,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  typeButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  input: {
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
  },
  resultCard: {
    margin: 16,
    marginTop: 0,
    elevation: 2,
    backgroundColor: '#e8f4f8',
  },
  divider: {
    marginVertical: 10,
  },
  resultValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2980b9',
    marginBottom: 10,
  },
  formula: {
    fontStyle: 'italic',
    marginBottom: 5,
  },
  calculation: {
    fontSize: 14,
  },
});

export default MolarityCalculator;