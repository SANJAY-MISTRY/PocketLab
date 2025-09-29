// Scientific reference data for laboratory work

export const references = {
  // Amino acid codes and properties
  aminoAcids: [
    { code: 'A', threeLetter: 'Ala', name: 'Alanine', mw: 89.09, pI: 6.00, hydrophobic: true },
    { code: 'R', threeLetter: 'Arg', name: 'Arginine', mw: 174.20, pI: 10.76, hydrophobic: false },
    { code: 'N', threeLetter: 'Asn', name: 'Asparagine', mw: 132.12, pI: 5.41, hydrophobic: false },
    { code: 'D', threeLetter: 'Asp', name: 'Aspartic Acid', mw: 133.10, pI: 2.77, hydrophobic: false },
    { code: 'C', threeLetter: 'Cys', name: 'Cysteine', mw: 121.16, pI: 5.07, hydrophobic: true },
    { code: 'E', threeLetter: 'Glu', name: 'Glutamic Acid', mw: 147.13, pI: 3.22, hydrophobic: false },
    { code: 'Q', threeLetter: 'Gln', name: 'Glutamine', mw: 146.15, pI: 5.65, hydrophobic: false },
    { code: 'G', threeLetter: 'Gly', name: 'Glycine', mw: 75.07, pI: 5.97, hydrophobic: true },
    { code: 'H', threeLetter: 'His', name: 'Histidine', mw: 155.16, pI: 7.59, hydrophobic: false },
    { code: 'I', threeLetter: 'Ile', name: 'Isoleucine', mw: 131.17, pI: 6.02, hydrophobic: true },
    { code: 'L', threeLetter: 'Leu', name: 'Leucine', mw: 131.17, pI: 5.98, hydrophobic: true },
    { code: 'K', threeLetter: 'Lys', name: 'Lysine', mw: 146.19, pI: 9.74, hydrophobic: false },
    { code: 'M', threeLetter: 'Met', name: 'Methionine', mw: 149.21, pI: 5.74, hydrophobic: true },
    { code: 'F', threeLetter: 'Phe', name: 'Phenylalanine', mw: 165.19, pI: 5.48, hydrophobic: true },
    { code: 'P', threeLetter: 'Pro', name: 'Proline', mw: 115.13, pI: 6.30, hydrophobic: true },
    { code: 'S', threeLetter: 'Ser', name: 'Serine', mw: 105.09, pI: 5.68, hydrophobic: false },
    { code: 'T', threeLetter: 'Thr', name: 'Threonine', mw: 119.12, pI: 5.60, hydrophobic: false },
    { code: 'W', threeLetter: 'Trp', name: 'Tryptophan', mw: 204.23, pI: 5.89, hydrophobic: true },
    { code: 'Y', threeLetter: 'Tyr', name: 'Tyrosine', mw: 181.19, pI: 5.66, hydrophobic: true },
    { code: 'V', threeLetter: 'Val', name: 'Valine', mw: 117.15, pI: 5.96, hydrophobic: true }
  ],

  // Common buffer recipes
  buffers: [
    {
      name: 'PBS (Phosphate Buffered Saline)',
      pH: 7.4,
      recipe: [
        '8 g NaCl',
        '0.2 g KCl',
        '1.44 g Na₂HPO₄',
        '0.24 g KH₂PO₄',
        'Dissolve in 800 mL distilled H₂O',
        'Adjust pH to 7.4',
        'Add H₂O to 1 L'
      ],
      uses: 'Cell culture, washing cells, general purpose buffer'
    },
    {
      name: 'TAE (Tris-Acetate-EDTA)',
      pH: 8.3,
      recipe: [
        '50X Stock Solution:',
        '242 g Tris base',
        '57.1 mL glacial acetic acid',
        '100 mL 0.5 M EDTA (pH 8.0)',
        'Add H₂O to 1 L',
        'Dilute to 1X for working solution'
      ],
      uses: 'DNA gel electrophoresis'
    },
    {
      name: 'TBE (Tris-Borate-EDTA)',
      pH: 8.3,
      recipe: [
        '5X Stock Solution:',
        '54 g Tris base',
        '27.5 g boric acid',
        '20 mL 0.5 M EDTA (pH 8.0)',
        'Add H₂O to 1 L',
        'Dilute to 0.5-1X for working solution'
      ],
      uses: 'DNA/RNA gel electrophoresis'
    },
    {
      name: 'Tris-HCl',
      pH: 'Variable (6.8-9.0)',
      recipe: [
        '1 M Stock Solution:',
        '121.1 g Tris base',
        'Add H₂O to 800 mL',
        'Adjust pH with HCl',
        'Add H₂O to 1 L'
      ],
      uses: 'General purpose buffer, protein studies'
    },
    {
      name: 'LB (Luria-Bertani) Medium',
      pH: 7.0,
      recipe: [
        '10 g tryptone',
        '5 g yeast extract',
        '10 g NaCl',
        'Add H₂O to 1 L',
        'Adjust pH to 7.0 with NaOH',
        'Autoclave'
      ],
      uses: 'Bacterial culture'
    }
  ],

  // Molecular weights of common chemicals
  molecularWeights: [
    { name: 'Water (H₂O)', mw: 18.02 },
    { name: 'Sodium Chloride (NaCl)', mw: 58.44 },
    { name: 'Potassium Chloride (KCl)', mw: 74.55 },
    { name: 'Calcium Chloride (CaCl₂)', mw: 110.98 },
    { name: 'Magnesium Chloride (MgCl₂)', mw: 95.21 },
    { name: 'Sodium Hydroxide (NaOH)', mw: 40.00 },
    { name: 'Hydrochloric Acid (HCl)', mw: 36.46 },
    { name: 'Glucose (C₆H₁₂O₆)', mw: 180.16 },
    { name: 'Sucrose (C₁₂H₂₂O₁₁)', mw: 342.30 },
    { name: 'Glycerol (C₃H₈O₃)', mw: 92.09 },
    { name: 'Tris Base (C₄H₁₁NO₃)', mw: 121.14 },
    { name: 'EDTA (C₁₀H₁₆N₂O₈)', mw: 292.24 },
    { name: 'SDS (C₁₂H₂₅NaO₄S)', mw: 288.38 },
    { name: 'Acetic Acid (C₂H₄O₂)', mw: 60.05 },
    { name: 'Ethanol (C₂H₆O)', mw: 46.07 }
  ],

  // Lab safety guidelines
  safetyGuidelines: [
    {
      category: 'General Laboratory Safety',
      rules: [
        'Always wear appropriate PPE (lab coat, gloves, safety glasses)',
        'No food or drink in the laboratory',
        'Know the location of safety equipment (eyewash, shower, fire extinguisher)',
        'Report all accidents immediately',
        'Label all containers with contents and date',
        'Clean up work area before leaving'
      ]
    },
    {
      category: 'Chemical Safety',
      rules: [
        'Read SDS before working with any chemical',
        'Use fume hood when working with volatile or hazardous chemicals',
        'Never pipette by mouth',
        'Dispose of chemicals properly according to waste guidelines',
        'Store chemicals according to compatibility groups',
        'Label all solutions with name, concentration, and date'
      ]
    },
    {
      category: 'Biological Safety',
      rules: [
        'Use appropriate biosafety level practices',
        'Disinfect work surfaces before and after use',
        'Autoclave all biohazardous waste',
        'Use biological safety cabinet when required',
        'Wash hands after handling biological materials',
        'Report any spills or exposures immediately'
      ]
    },
    {
      category: 'Equipment Safety',
      rules: [
        'Receive proper training before using equipment',
        'Inspect equipment before use',
        'Do not use damaged equipment',
        'Turn off equipment when not in use',
        'Follow manufacturer's instructions',
        'Report malfunctioning equipment'
      ]
    }
  ]
};

export default references;