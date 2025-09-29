import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const UnitConversionCalculatorScreen = ({ navigation }) => {
  const [inputValue, setInputValue] = useState('');
  const [fromUnit, setFromUnit] = useState('mL');
  const [toUnit, setToUnit] = useState('L');
  const [category, setCategory] = useState('Volume');
  const [result, setResult] = useState(null);

  const conversionCategories = {
    Volume: {
      units: ['L', 'mL', 'μL', 'nL', 'pL'],
      baseUnit: 'L',
      conversions: {
        'L': 1,
        'mL': 1000,
        'μL': 1000000,
        'nL': 1000000000,
        'pL': 1000000000000
      }
    },
    Mass: {
      units: ['kg', 'g', 'mg', 'μg', 'ng', 'pg'],
      baseUnit: 'g',
      conversions: {
        'kg': 0.001,
        'g': 1,
        'mg': 1000,
        'μg': 1000000,
        'ng': 1000000000,
        'pg': 1000000000000
      }
    },
    Concentration: {
      units: ['M', 'mM', 'μM', 'nM', 'pM'],
      baseUnit: 'M',
      conversions: {
        'M': 1,
        'mM': 1000,
        'μM': 1000000,
        'nM': 1000000000,
        'pM': 1000000000000
      }
    },
    Temperature: {
      units: ['°C', '°F', 'K'],
      baseUnit: '°C',
      conversions: {
        '°C': (val, to) => {
          if (to === '°F') return (val * 9/5) + 32;
          if (to === 'K') return val + 273.15;
          return val;
        },
        '°F': (val, to) => {
          if (to === '°C') return (val - 32) * 5/9;
          if (to === 'K') return ((val - 32) * 5/9) + 273.15;
          return val;
        },
        'K': (val, to) => {
          if (to === '°C') return val - 273.15;
          if (to === '°F') return ((val - 273.15) * 9/5) + 32;
          return val;
        }
      }
    }
  };

  const CategorySelector = ({ value, onSelect, options }) => {
    const [showOptions, setShowOptions] = useState(false);

    return (
      <View style={styles.categoryContainer}>
        <TouchableOpacity
          style={styles.categorySelector}
          onPress={() => setShowOptions(!showOptions)}
        >
          <Text style={styles.categoryText}>{value}</Text>
          <Ionicons name={showOptions ? "chevron-up" : "chevron-down"} size={20} color="#AAAAAA" />
        </TouchableOpacity>
        {showOptions && (
          <View style={styles.categoryOptionsContainer}>
            {options.map((option) => (
              <TouchableOpacity
                key={option}
                style={styles.categoryOption}
                onPress={() => {
                  onSelect(option);
                  setShowOptions(false);
                }}
              >
                <Text style={styles.categoryOptionText}>{option}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    );
  };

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

  const convert = () => {
    if (!inputValue) {
      Alert.alert('Error', 'Please enter a value to convert');
      return;
    }

    try {
      const value = parseFloat(inputValue);
      const categoryData = conversionCategories[category];
      
      let convertedValue;
      
      if (category === 'Temperature') {
        // Special handling for temperature conversions
        convertedValue = categoryData.conversions[fromUnit](value, toUnit);
      } else {
        // Standard unit conversions
        const fromConversion = categoryData.conversions[fromUnit];
        const toConversion = categoryData.conversions[toUnit];
        convertedValue = value / fromConversion * toConversion;
      }

      setResult({
        original: `${value} ${fromUnit}`,
        converted: `${convertedValue.toFixed(6)} ${toUnit}`,
        scientificNotation: convertedValue.toExponential(3)
      });
    } catch (error) {
      Alert.alert('Error', 'Invalid input value');
    }
  };

  const reset = () => {
    setInputValue('');
    setResult(null);
  };

  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
    if (result) {
      convert();
    }
  };

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    const units = conversionCategories[newCategory].units;
    setFromUnit(units[0]);
    setToUnit(units[1]);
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
          <Text style={styles.title}>Unit Converter</Text>
          
          {/* Category Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Category</Text>
            <CategorySelector
              value={category}
              onSelect={handleCategoryChange}
              options={Object.keys(conversionCategories)}
            />
          </View>

          {/* Input Value */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Value to Convert</Text>
            <TextInput
              style={styles.textInput}
              value={inputValue}
              onChangeText={setInputValue}
              placeholder="Enter value"
              placeholderTextColor="#666666"
              keyboardType="numeric"
            />
          </View>

          {/* From and To Units */}
          <View style={styles.conversionRow}>
            <UnitSelector
              value={fromUnit}
              onSelect={setFromUnit}
              options={conversionCategories[category].units}
              label="From"
            />
            
            <TouchableOpacity style={styles.swapButton} onPress={swapUnits}>
              <Ionicons name="swap-horizontal" size={24} color="#4CAF50" />
            </TouchableOpacity>
            
            <UnitSelector
              value={toUnit}
              onSelect={setToUnit}
              options={conversionCategories[category].units}
              label="To"
            />
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.calculateButton} onPress={convert}>
              <Text style={styles.buttonText}>Convert</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.resetButton} onPress={reset}>
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
          </View>

          {/* Result */}
          {result && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultTitle}>Result:</Text>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Original:</Text>
                <Text style={styles.resultValue}>{result.original}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Converted:</Text>
                <Text style={styles.resultValue}>{result.converted}</Text>
              </View>
              <View style={styles.resultRow}>
                <Text style={styles.resultLabel}>Scientific:</Text>
                <Text style={styles.resultValue}>{result.scientificNotation}</Text>
              </View>
            </View>
          )}

          {/* Illustration */}
          <View style={styles.illustrationContainer}>
            <View style={styles.conversionIllustration}>
              <View style={styles.measurementTool}>
                <View style={styles.ruler}></View>
                <View style={styles.scale}></View>
              </View>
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
  inputGroup: {
    marginBottom: 24,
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
  categoryContainer: {
    position: 'relative',
  },
  categorySelector: {
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  categoryOptionsContainer: {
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
  categoryOption: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#444444',
  },
  categoryOptionText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  conversionRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  swapButton: {
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 16,
    marginHorizontal: 8,
  },
  unitContainer: {
    flex: 1,
    position: 'relative',
  },
  unitSelector: {
    backgroundColor: '#2A2A2A',
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  unitText: {
    color: '#FFFFFF',
    fontSize: 16,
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
  conversionIllustration: {
    alignItems: 'center',
  },
  measurementTool: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ruler: {
    width: 80,
    height: 8,
    backgroundColor: '#4CAF50',
    borderRadius: 4,
    marginRight: 20,
  },
  scale: {
    width: 60,
    height: 60,
    borderWidth: 3,
    borderColor: '#4CAF50',
    borderRadius: 30,
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
  },
});

export default UnitConversionCalculatorScreen;
