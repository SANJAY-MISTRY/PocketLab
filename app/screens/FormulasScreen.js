import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const formulaCategories = {
  chemistry: {
    title: 'Chemistry Formulas',
    icon: 'flask',
    color: '#4CAF50',
    formulas: [
      {
        name: 'Molarity',
        formula: 'M = n / V',
        description: 'Concentration in moles per liter',
        variables: 'M = molarity (mol/L), n = moles of solute, V = volume of solution (L)'
      },
      {
        name: 'Dilution',
        formula: 'C₁V₁ = C₂V₂',
        description: 'Dilution of solutions',
        variables: 'C₁ = initial concentration, V₁ = initial volume, C₂ = final concentration, V₂ = final volume'
      },
      {
        name: 'pH',
        formula: 'pH = -log[H⁺]',
        description: 'Measure of acidity',
        variables: 'pH = potential of hydrogen, [H⁺] = hydrogen ion concentration'
      },
      {
        name: 'Henderson-Hasselbalch',
        formula: 'pH = pKa + log([A⁻]/[HA])',
        description: 'Buffer pH calculation',
        variables: 'pKa = acid dissociation constant, [A⁻] = conjugate base, [HA] = weak acid'
      },
      {
        name: 'Beer-Lambert Law',
        formula: 'A = εbc',
        description: 'Absorbance and concentration relationship',
        variables: 'A = absorbance, ε = molar absorptivity, b = path length, c = concentration'
      },
      {
        name: 'Ideal Gas Law',
        formula: 'PV = nRT',
        description: 'Gas behavior under standard conditions',
        variables: 'P = pressure, V = volume, n = moles, R = gas constant, T = temperature'
      }
    ]
  },
  biology: {
    title: 'Biology Formulas',
    icon: 'git-network',
    color: '#E91E63',
    formulas: [
      {
        name: 'Cell Density',
        formula: 'Cells/mL = (Count × Dilution) / (Volume × Squares)',
        description: 'Hemocytometer cell counting',
        variables: 'Count = cells counted, Dilution = dilution factor, Volume = volume per square, Squares = number of squares counted'
      },
      {
        name: 'Protein Concentration (Bradford)',
        formula: 'C = (A₅₉₅ - blank) / slope',
        description: 'Bradford protein assay',
        variables: 'C = concentration, A₅₉₅ = absorbance at 595nm, slope = from standard curve'
      },
      {
        name: 'DNA/RNA Concentration',
        formula: 'C (μg/mL) = A₂₆₀ × dilution × 50 (DNA) or 40 (RNA)',
        description: 'Nucleic acid quantification',
        variables: 'C = concentration, A₂₆₀ = absorbance at 260nm'
      },
      {
        name: 'PCR Efficiency',
        formula: 'E = 10^(-1/slope) - 1',
        description: 'qPCR efficiency calculation',
        variables: 'E = efficiency, slope = from standard curve'
      },
      {
        name: 'Generation Time',
        formula: 'g = t × log(2) / log(N/N₀)',
        description: 'Bacterial growth rate',
        variables: 'g = generation time, t = time, N = final cell number, N₀ = initial cell number'
      },
      {
        name: 'Enzyme Activity',
        formula: 'Activity = ΔA/min × Vt × dilution / (ε × Vs × l)',
        description: 'Enzyme activity calculation',
        variables: 'ΔA/min = change in absorbance per minute, Vt = total volume, ε = extinction coefficient, Vs = sample volume, l = path length'
      }
    ]
  },
  physics: {
    title: 'Physics Formulas',
    icon: 'nuclear',
    color: '#FF9800',
    formulas: [
      {
        name: 'Centrifugal Force',
        formula: 'RCF = 1.118 × 10⁻⁵ × r × N²',
        description: 'Relative centrifugal force',
        variables: 'RCF = relative centrifugal force (×g), r = radius (cm), N = speed (rpm)'
      },
      {
        name: 'Wavelength-Energy',
        formula: 'E = hc/λ',
        description: 'Energy of electromagnetic radiation',
        variables: 'E = energy, h = Planck constant, c = speed of light, λ = wavelength'
      },
      {
        name: 'Ohm\'s Law',
        formula: 'V = IR',
        description: 'Electrical relationship',
        variables: 'V = voltage, I = current, R = resistance'
      },
      {
        name: 'Power',
        formula: 'P = V²/R = I²R = VI',
        description: 'Electrical power',
        variables: 'P = power, V = voltage, I = current, R = resistance'
      },
      {
        name: 'Radioactive Decay',
        formula: 'N(t) = N₀e^(-λt)',
        description: 'Radioactive decay over time',
        variables: 'N(t) = amount at time t, N₀ = initial amount, λ = decay constant, t = time'
      }
    ]
  },
  statistics: {
    title: 'Statistics Formulas',
    icon: 'stats-chart',
    color: '#2196F3',
    formulas: [
      {
        name: 'Standard Deviation',
        formula: 'σ = √(Σ(x - μ)² / N)',
        description: 'Measure of data spread',
        variables: 'σ = standard deviation, x = data points, μ = mean, N = number of data points'
      },
      {
        name: 'Standard Error',
        formula: 'SE = σ / √n',
        description: 'Standard error of the mean',
        variables: 'SE = standard error, σ = standard deviation, n = sample size'
      },
      {
        name: 'Coefficient of Variation',
        formula: 'CV = (σ / μ) × 100%',
        description: 'Relative variability',
        variables: 'CV = coefficient of variation, σ = standard deviation, μ = mean'
      },
      {
        name: 'Linear Regression',
        formula: 'y = mx + b',
        description: 'Linear relationship',
        variables: 'y = dependent variable, m = slope, x = independent variable, b = y-intercept'
      },
      {
        name: 'Correlation Coefficient',
        formula: 'r = Σ((x - x̄)(y - ȳ)) / √(Σ(x - x̄)²Σ(y - ȳ)²)',
        description: 'Strength of linear relationship',
        variables: 'r = correlation coefficient, x̄ = mean of x, ȳ = mean of y'
      }
    ]
  }
};

const FormulasScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedFormula, setSelectedFormula] = useState(null);

  const CategoryCard = ({ categoryKey, category }) => (
    <TouchableOpacity
      style={[styles.categoryCard, { borderColor: category.color }]}
      onPress={() => setSelectedCategory({ key: categoryKey, ...category })}
    >
      <View style={[styles.iconContainer, { backgroundColor: category.color }]}>
        <Ionicons name={category.icon} size={28} color="#FFFFFF" />
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{category.title}</Text>
        <Text style={styles.cardSubtitle}>{category.formulas.length} formulas</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color="#AAAAAA" />
    </TouchableOpacity>
  );

  const FormulaCard = ({ formula }) => (
    <TouchableOpacity
      style={styles.formulaCard}
      onPress={() => setSelectedFormula(formula)}
    >
      <Text style={styles.formulaName}>{formula.name}</Text>
      <Text style={styles.formulaEquation}>{formula.formula}</Text>
      <Text style={styles.formulaDescription}>{formula.description}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {Object.entries(formulaCategories).map(([key, category]) => (
          <CategoryCard key={key} categoryKey={key} category={category} />
        ))}
      </ScrollView>

      {/* Category Modal */}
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
            {selectedCategory?.formulas.map((formula, index) => (
              <FormulaCard key={index} formula={formula} />
            ))}
          </ScrollView>
        </View>
      </Modal>

      {/* Formula Detail Modal */}
      <Modal
        visible={!!selectedFormula}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setSelectedFormula(null)}
      >
        <View style={styles.overlayContainer}>
          <View style={styles.formulaDetailCard}>
            <View style={styles.formulaDetailHeader}>
              <Text style={styles.formulaDetailTitle}>{selectedFormula?.name}</Text>
              <TouchableOpacity onPress={() => setSelectedFormula(null)}>
                <Ionicons name="close" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.formulaDetailContent}>
              <Text style={styles.formulaDetailEquation}>{selectedFormula?.formula}</Text>
              <Text style={styles.formulaDetailDescription}>{selectedFormula?.description}</Text>
              
              <Text style={styles.variablesTitle}>Variables:</Text>
              <Text style={styles.variablesText}>{selectedFormula?.variables}</Text>
            </View>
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
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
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
  formulaCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333333',
  },
  formulaName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  formulaEquation: {
    fontSize: 20,
    color: '#4CAF50',
    fontFamily: 'monospace',
    marginBottom: 8,
    textAlign: 'center',
    backgroundColor: '#0A1A0A',
    padding: 12,
    borderRadius: 8,
  },
  formulaDescription: {
    fontSize: 14,
    color: '#AAAAAA',
    lineHeight: 20,
  },
  overlayContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  formulaDetailCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 400,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  formulaDetailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  formulaDetailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  formulaDetailContent: {
    alignItems: 'center',
  },
  formulaDetailEquation: {
    fontSize: 28,
    color: '#4CAF50',
    fontFamily: 'monospace',
    marginBottom: 16,
    textAlign: 'center',
    backgroundColor: '#0A1A0A',
    padding: 16,
    borderRadius: 12,
    width: '100%',
  },
  formulaDetailDescription: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  variablesTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  variablesText: {
    fontSize: 14,
    color: '#AAAAAA',
    lineHeight: 20,
    textAlign: 'left',
  },
});

export default FormulasScreen;
