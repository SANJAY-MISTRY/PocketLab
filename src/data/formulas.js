// Scientific formulas for laboratory calculations

export const formulas = [
  {
    id: '1',
    title: 'Molarity',
    formula: 'M = n / V',
    description: 'Molarity (M) is the concentration of a solution expressed as the number of moles of solute (n) per liter of solution (V).',
    example: 'If 0.5 moles of NaCl is dissolved in 2 liters of solution, the molarity is 0.25 M.'
  },
  {
    id: '2',
    title: 'Dilution',
    formula: 'C₁V₁ = C₂V₂',
    description: 'When diluting a solution, the product of the initial concentration (C₁) and volume (V₁) equals the product of the final concentration (C₂) and volume (V₂).',
    example: 'To dilute 100 mL of a 5 M solution to 2 M, you need a final volume of 250 mL.'
  },
  {
    id: '3',
    title: 'pH',
    formula: 'pH = -log[H⁺]',
    description: 'pH is the negative logarithm (base 10) of the hydrogen ion concentration [H⁺] in moles per liter.',
    example: 'A solution with [H⁺] = 1 × 10⁻⁷ M has a pH of 7.'
  },
  {
    id: '4',
    title: 'Beer-Lambert Law',
    formula: 'A = εcl',
    description: 'Absorbance (A) equals the molar absorptivity (ε) multiplied by the concentration (c) and the path length (l).',
    example: 'If ε = 5000 M⁻¹cm⁻¹, c = 0.002 M, and l = 1 cm, then A = 10.'
  },
  {
    id: '5',
    title: 'Henderson-Hasselbalch',
    formula: 'pH = pKa + log([A⁻]/[HA])',
    description: 'Relates the pH of a buffer solution to the pKa of the acid and the ratio of conjugate base [A⁻] to acid [HA].',
    example: 'For a buffer with pKa = 4.8 and [A⁻]/[HA] = 2, the pH = 5.1.'
  }
];

export default formulas;