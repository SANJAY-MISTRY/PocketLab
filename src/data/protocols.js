// Common laboratory protocols

export const protocols = [
  {
    id: '1',
    title: 'DNA Extraction',
    description: 'Standard protocol for extracting DNA from cells',
    steps: [
      'Collect cell sample and place in microcentrifuge tube',
      'Add 500 μL of lysis buffer and vortex for 15 seconds',
      'Incubate at 56°C for 10 minutes',
      'Add 500 μL of phenol-chloroform and mix gently',
      'Centrifuge at 12,000 rpm for 5 minutes',
      'Transfer aqueous phase to new tube',
      'Add 500 μL of isopropanol and mix by inversion',
      'Centrifuge at 12,000 rpm for 10 minutes',
      'Discard supernatant and wash pellet with 70% ethanol',
      'Air dry pellet and resuspend in TE buffer'
    ],
    materials: [
      'Microcentrifuge tubes',
      'Lysis buffer',
      'Phenol-chloroform',
      'Isopropanol',
      '70% Ethanol',
      'TE buffer',
      'Microcentrifuge',
      'Vortex mixer',
      'Incubator or heat block'
    ]
  },
  {
    id: '2',
    title: 'PCR Reaction Setup',
    description: 'Standard polymerase chain reaction setup',
    steps: [
      'Prepare master mix: buffer, dNTPs, primers, polymerase',
      'Aliquot master mix into PCR tubes',
      'Add template DNA to each tube',
      'Mix gently and briefly centrifuge',
      'Place tubes in thermal cycler with appropriate program',
      'Run PCR: initial denaturation, 25-35 cycles, final extension',
      'Store products at 4°C or analyze immediately'
    ],
    materials: [
      'PCR tubes',
      'PCR buffer',
      'dNTPs',
      'Forward and reverse primers',
      'DNA polymerase',
      'Template DNA',
      'Nuclease-free water',
      'Micropipettes',
      'Thermal cycler'
    ]
  },
  {
    id: '3',
    title: 'Protein Quantification (Bradford Assay)',
    description: 'Colorimetric assay for protein concentration determination',
    steps: [
      'Prepare BSA standards (0, 0.2, 0.4, 0.6, 0.8, 1.0 mg/mL)',
      'Add 10 μL of each standard and unknown samples to microplate wells',
      'Add 200 μL of Bradford reagent to each well',
      'Incubate at room temperature for 5 minutes',
      'Measure absorbance at 595 nm',
      'Create standard curve and determine unknown concentrations'
    ],
    materials: [
      'BSA standard',
      'Bradford reagent',
      'Microplate',
      'Micropipettes',
      'Spectrophotometer or plate reader'
    ]
  },
  {
    id: '4',
    title: 'Bacterial Transformation',
    description: 'Introduction of plasmid DNA into competent bacteria',
    steps: [
      'Thaw competent cells on ice (20-30 minutes)',
      'Add 1-5 μL of plasmid DNA to cells and mix gently',
      'Incubate on ice for 30 minutes',
      'Heat shock at 42°C for 45 seconds',
      'Return to ice for 2 minutes',
      'Add 950 μL of SOC medium',
      'Incubate at 37°C for 1 hour with shaking',
      'Plate 50-200 μL on selective media',
      'Incubate plates at 37°C overnight'
    ],
    materials: [
      'Competent cells',
      'Plasmid DNA',
      'SOC medium',
      'Selective agar plates',
      'Ice bucket',
      'Water bath or heat block',
      'Incubator',
      'Micropipettes'
    ]
  },
  {
    id: '5',
    title: 'SDS-PAGE',
    description: 'Protein separation by gel electrophoresis',
    steps: [
      'Prepare resolving gel and allow to polymerize',
      'Prepare stacking gel and add on top of resolving gel',
      'Prepare protein samples with loading buffer and heat at 95°C for 5 minutes',
      'Load samples and molecular weight marker into wells',
      'Run gel at 100-120V until dye front reaches bottom',
      'Stain gel with Coomassie blue for 1 hour',
      'Destain gel until background is clear and bands are visible'
    ],
    materials: [
      'Acrylamide/bis-acrylamide',
      'SDS',
      'APS',
      'TEMED',
      'Running buffer',
      'Protein samples',
      'Loading buffer',
      'Molecular weight marker',
      'Electrophoresis apparatus',
      'Power supply',
      'Coomassie blue stain',
      'Destaining solution'
    ]
  }
];

export default protocols;