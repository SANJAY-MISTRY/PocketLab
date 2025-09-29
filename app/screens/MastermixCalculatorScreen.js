import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const MastermixCalculatorScreen = ({ navigation }) => {
  const [numberOfReactions, setNumberOfReactions] = useState('');
  const [reactionVolume, setReactionVolume] = useState('20');
  const [extraPercent, setExtraPercent] = useState('10');
  const [components, setComponents] = useState([
    { name: 'PCR Buffer (10x)', concentration: '1x', volume: '2', stockConc: '10x' },
    { name: 'dNTPs', concentration: '0.2 mM', volume: '0.4', stockConc: '10 mM' },
    { name: 'Forward Primer', concentration: '0.5 μM', volume: '0.4', stockConc: '25 μM' },
    { name: 'Reverse Primer', concentration: '0.5 μM', volume: '0.4', stockConc: '25 μM' },
    { name: 'Taq Polymerase', concentration: '1.25 U', volume: '0.1', stockConc: '5 U/μL' },
    { name: 'Template DNA', concentration: '10-100 ng', volume: '1', stockConc: 'variable' },
    { name: 'Water', concentration: '', volume: '15.7', stockConc: '' }
  ]);
  const [result, setResult] = useState(null);

  const ComponentRow = ({ component, index, onUpdate }) => (
    <View style={styles.componentRow}>
      <View style={styles.componentInfo}>
        <Text style={styles.componentName}>{component.name}</Text>
        <Text style={styles.componentConc}>{component.concentration}</Text>
      </View>
      <View style={styles.volumeInputContainer}>
        <TextInput
          style={styles.volumeInput}
          value={component.volume}
          onChangeText={(value) => onUpdate(index, 'volume', value)}
          keyboardType="numeric"
          placeholder="0"
          placeholderTextColor="#666666"
        />
        <Text style={styles.volumeUnit}>μL</Text>
      </View>
    </View>
  );

  const updateComponent = (index, field, value) => {
    const newComponents = [...components];
    newComponents[index] = { ...newComponents[index], [field]: value };
    
    // Auto-calculate water volume
    if (field === 'volume' && index !== components.length - 1) {
      const totalOtherVolumes = newComponents
        .slice(0, -1)
        .reduce((sum, comp) => sum + (parseFloat(comp.volume) || 0), 0);
      const waterVolume = parseFloat(reactionVolume) - totalOtherVolumes;
      newComponents[newComponents.length - 1].volume = Math.max(0, waterVolume).toString();
    }
    
    setComponents(newComponents);
  };

  const addComponent = () => {
    const newComponent = {
      name: 'New Component',
      concentration: '',
      volume: '0',
      stockConc: ''
    };
    setComponents([...components.slice(0, -1), newComponent, components[components.length - 1]]);
  };

  const removeComponent = (index) => {
    if (components.length > 2 && index !== components.length - 1) {
      const newComponents = components.filter((_, i) => i !== index);
      setComponents(newComponents);
    }
  };

  const calculate = () => {
    if (!numberOfReactions || !reactionVolume) {
      Alert.alert('Error', 'Please enter number of reactions and reaction volume');
      return;
    }

    try {
      const numReactions = parseInt(numberOfReactions);
      const extra = parseFloat(extraPercent) / 100;
      const totalReactions = Math.ceil(numReactions * (1 + extra));

      const mastermixComponents = components.slice(0, -1).map(component => {
        const volumePerReaction = parseFloat(component.volume) || 0;
        const totalVolume = volumePerReaction * totalReactions;
        
        return {
          ...component,
          volumePerReaction: volumePerReaction.toFixed(1),
          totalVolume: totalVolume.toFixed(1),
          displayVolume: totalVolume < 1000 ? `${totalVolume.toFixed(1)} μL` : `${(totalVolume/1000).toFixed(2)} mL`
        };
      });

      const templateComponent = components[components.length - 2];
      const templateVolumePerReaction = parseFloat(templateComponent.volume) || 0;

      const mastermixTotalVolume = mastermixComponents.reduce((sum, comp) => 
        sum + parseFloat(comp.totalVolume), 0
      );

      const mastermixVolumePerReaction = mastermixTotalVolume / totalReactions;
      const templateTotalVolume = templateVolumePerReaction * numReactions;

      setResult({
        totalReactions,
        extraReactions: totalReactions - numReactions,
        mastermixComponents,
        mastermixTotalVolume: mastermixTotalVolume.toFixed(1),
        mastermixVolumePerReaction: mastermixVolumePerReaction.toFixed(1),
        templateVolumePerReaction: templateVolumePerReaction.toFixed(1),
        templateTotalVolume: templateTotalVolume.toFixed(1),
        finalReactionVolume: reactionVolume
      });
    } catch (error) {
      Alert.alert('Error', 'Invalid input values');
    }
  };

  const reset = () => {
    setNumberOfReactions('');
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
          <Text style={styles.title}>PCR Mastermix Calculator</Text>

          {/* Input Parameters */}
          <View style={styles.parametersContainer}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Number of Reactions</Text>
              <TextInput
                style={styles.textInput}
                value={numberOfReactions}
                onChangeText={setNumberOfReactions}
                placeholder="Enter number of reactions"
                placeholderTextColor="#666666"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputRow}>
              <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.inputLabel}>Reaction Volume (μL)</Text>
                <TextInput
                  style={styles.textInput}
                  value={reactionVolume}
                  onChangeText={setReactionVolume}
                  placeholder="20"
                  placeholderTextColor="#666666"
                  keyboardType="numeric"
                />
              </View>

              <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                <Text style={styles.inputLabel}>Extra (%)</Text>
                <TextInput
                  style={styles.textInput}
                  value={extraPercent}
                  onChangeText={setExtraPercent}
                  placeholder="10"
                  placeholderTextColor="#666666"
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Components */}
          <View style={styles.componentsContainer}>
            <View style={styles.componentsHeader}>
              <Text style={styles.componentsTitle}>PCR Components</Text>
              <TouchableOpacity style={styles.addButton} onPress={addComponent}>
                <Ionicons name="add" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            {components.map((component, index) => (
              <View key={index} style={styles.componentContainer}>
                <ComponentRow
                  component={component}
                  index={index}
                  onUpdate={updateComponent}
                />
                {index !== components.length - 1 && components.length > 2 && (
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeComponent(index)}
                  >
                    <Ionicons name="close" size={16} color="#FF5252" />
                  </TouchableOpacity>
                )}
              </View>
            ))}

            <View style={styles.totalVolumeContainer}>
              <Text style={styles.totalVolumeText}>
                Total Volume: {components.reduce((sum, comp) => sum + (parseFloat(comp.volume) || 0), 0).toFixed(1)} μL
              </Text>
            </View>
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.calculateButton} onPress={calculate}>
              <Text style={styles.buttonText}>Calculate Mastermix</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.resetButton} onPress={reset}>
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>

          {/* Results */}
          {result && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultTitle}>Mastermix Preparation:</Text>
              
              <View style={styles.summaryContainer}>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Reactions needed:</Text>
                  <Text style={styles.resultValue}>{numberOfReactions}</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Extra reactions:</Text>
                  <Text style={styles.resultValue}>{result.extraReactions}</Text>
                </View>
                <View style={styles.resultRow}>
                  <Text style={styles.resultLabel}>Total to prepare:</Text>
                  <Text style={styles.resultValue}>{result.totalReactions}</Text>
                </View>
              </View>

              <Text style={styles.sectionTitle}>Mastermix Components:</Text>
              {result.mastermixComponents.map((component, index) => (
                <View key={index} style={styles.resultComponentRow}>
                  <Text style={styles.componentResultName}>{component.name}</Text>
                  <Text style={styles.componentResultVolume}>{component.displayVolume}</Text>
                </View>
              ))}

              <View style={styles.instructionsContainer}>
                <Text style={styles.instructionsTitle}>Protocol:</Text>
                <Text style={styles.instructionText}>
                  1. Prepare mastermix with components above
                </Text>
                <Text style={styles.instructionText}>
                  2. Add {result.mastermixVolumePerReaction} μL mastermix per reaction
                </Text>
                <Text style={styles.instructionText}>
                  3. Add {result.templateVolumePerReaction} μL template DNA per reaction
                </Text>
                <Text style={styles.instructionText}>
                  4. Final reaction volume: {result.finalReactionVolume} μL
                </Text>
              </View>
            </View>
          )}

          {/* Illustration */}
          <View style={styles.illustrationContainer}>
            <View style={styles.pcrIllustration}>
              <View style={styles.tube}></View>
              <View style={styles.tube}></View>
              <View style={styles.tube}></View>
              <View style={styles.thermocycler}></View>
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
    marginBottom: 30,
  },
  parametersContainer: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
  },
  inputLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
    fontWeight: '500',
  },
  textInput: {
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#FFFFFF',
  },
  componentsContainer: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  componentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  componentsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 20,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  componentContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  componentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 12,
  },
  componentInfo: {
    flex: 1,
  },
  componentName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
  componentConc: {
    color: '#AAAAAA',
    fontSize: 12,
    marginTop: 2,
  },
  volumeInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  volumeInput: {
    backgroundColor: '#121212',
    borderRadius: 6,
    padding: 8,
    fontSize: 14,
    color: '#FFFFFF',
    width: 60,
    textAlign: 'center',
  },
  volumeUnit: {
    color: '#AAAAAA',
    fontSize: 12,
    marginLeft: 4,
  },
  removeButton: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  totalVolumeContainer: {
    marginTop: 12,
    padding: 12,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    borderRadius: 8,
  },
  totalVolumeText: {
    color: '#4CAF50',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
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
  summaryContainer: {
    marginBottom: 16,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 12,
    marginTop: 8,
  },
  resultComponentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#2A2A2A',
    borderRadius: 6,
    marginBottom: 4,
  },
  componentResultName: {
    color: '#FFFFFF',
    fontSize: 14,
    flex: 1,
  },
  componentResultVolume: {
    color: '#4CAF50',
    fontSize: 14,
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
  pcrIllustration: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  tube: {
    width: 20,
    height: 40,
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    marginHorizontal: 4,
    opacity: 0.7,
  },
  thermocycler: {
    width: 60,
    height: 30,
    backgroundColor: '#FF9800',
    borderRadius: 8,
    marginLeft: 20,
  },
});

export default MastermixCalculatorScreen;
