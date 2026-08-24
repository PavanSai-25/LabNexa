export interface ProductOption {
  size: string;
  price: number;
  sku: string;
}

export interface TechnicalSpec {
  [key: string]: string;
}

export interface Product {
  id: string;
  name: string;
  brand: 'AuraChem' | 'AuraPore' | 'AuraGene' | 'AuraPure' | 'AuraPharma';
  catalogNumber: string;
  casNumber?: string;
  synonyms?: string[];
  formula?: string;
  molecularWeight?: number;
  purity?: string;
  grade?: string;
  category: 'Chemicals' | 'Reagents' | 'Life Science' | 'Analytical' | 'Filtration' | 'Lab Equipment';
  subCategory: string;
  description: string;
  options: ProductOption[];
  availability: 'in-stock' | 'limited' | 'ships-today' | 'ships-1-3' | 'made-to-order';
  availabilityDays: number;
  shippingToday: boolean;
  physicalState: 'Liquid' | 'Powder' | 'Solid' | 'Gas' | 'Membrane' | 'Apparatus';
  storageTemperature: string;
  hazardPictograms?: ('flammable' | 'toxic' | 'corrosive' | 'harmful' | 'environmental')[];
  hStatements?: string[];
  pStatements?: string[];
  applications: string[];
  industries: string[];
  documents: {
    sdsUrl: string;
    coaUrl: string;
    tdsUrl: string;
  };
  reviews: {
    user: string;
    rating: number;
    comment: string;
    date: string;
  }[];
}

export const products: Product[] = [
  {
    id: 'eth-998',
    name: 'Ethanol, Absolute, ACS Grade',
    brand: 'AuraChem',
    catalogNumber: 'AC-ETH-998',
    casNumber: '64-17-5',
    synonyms: ['Ethyl Alcohol', 'Grain Alcohol', 'EtOH'],
    formula: 'C₂H₅OH',
    molecularWeight: 46.07,
    purity: '≥99.8%',
    grade: 'ACS Grade',
    category: 'Chemicals',
    subCategory: 'Solvents',
    description: 'High-purity ACS grade absolute ethanol suitable for analytical spectroscopy, organic synthesis, and general laboratory preparative work.',
    options: [
      { size: '500 mL', price: 42.50, sku: 'AC-ETH-998-500M' },
      { size: '1 L', price: 72.00, sku: 'AC-ETH-998-1L' },
      { size: '4 L', price: 210.00, sku: 'AC-ETH-998-4L' },
      { size: '20 L (Drum)', price: 850.00, sku: 'AC-ETH-998-20L' }
    ],
    availability: 'ships-today',
    availabilityDays: 0,
    shippingToday: true,
    physicalState: 'Liquid',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: ['flammable', 'harmful'],
    hStatements: ['H225: Highly flammable liquid and vapor', 'H319: Causes serious eye irritation'],
    pStatements: [
      'P210: Keep away from heat, hot surfaces, sparks, open flames and other ignition sources. No smoking.',
      'P305+P351+P338: IF IN EYES: Rinse cautiously with water for several minutes.'
    ],
    applications: ['Spectroscopy', 'Analytical Testing', 'Synthesis', 'Cleaning'],
    industries: ['Pharmaceutical', 'Biotechnology', 'Academic Research', 'Diagnostics'],
    documents: {
      sdsUrl: '#sds-eth-998',
      coaUrl: '#coa-eth-998',
      tdsUrl: '#tds-eth-998'
    },
    reviews: [
      { user: 'Dr. Sarah Lin, MIT', rating: 5, comment: 'Excellent optical clarity, low water residue. Perfect for UV-Vis background blanks.', date: '2026-05-12' },
      { user: 'Robert G., Biopharma Corp', rating: 4, comment: 'Consistently meets ACS requirements. Delivery was secure.', date: '2026-07-02' }
    ]
  },
  {
    id: 'eth-hplc',
    name: 'Ethanol, Gradient Grade for HPLC',
    brand: 'AuraChem',
    catalogNumber: 'AC-ETH-HPLC',
    casNumber: '64-17-5',
    synonyms: ['Ethyl Alcohol', 'Chromatography Grade EtOH'],
    formula: 'C₂H₅OH',
    molecularWeight: 46.07,
    purity: '≥99.9%',
    grade: 'HPLC Grade',
    category: 'Chemicals',
    subCategory: 'Solvents',
    description: 'Specifically purified and filtered through 0.2 μm filters to meet ultra-low UV absorbance requirements, ensuring minimal baseline noise and drift in HPLC analyses.',
    options: [
      { size: '1 L', price: 95.00, sku: 'AC-ETH-HPLC-1L' },
      { size: '4 L', price: 285.00, sku: 'AC-ETH-HPLC-4L' }
    ],
    availability: 'in-stock',
    availabilityDays: 1,
    shippingToday: true,
    physicalState: 'Liquid',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: ['flammable', 'harmful'],
    hStatements: ['H225: Highly flammable liquid and vapor', 'H319: Causes serious eye irritation'],
    pStatements: [
      'P210: Keep away from heat/sparks/open flames. No smoking.',
      'P233: Keep container tightly closed.'
    ],
    applications: ['Chromatography', 'Analytical Testing', 'Spectroscopy'],
    industries: ['Pharmaceutical', 'Biotechnology', 'Clinical', 'Diagnostics'],
    documents: {
      sdsUrl: '#sds-eth-hplc',
      coaUrl: '#coa-eth-hplc',
      tdsUrl: '#tds-eth-hplc'
    },
    reviews: [
      { user: 'HPLC Analyst, LabCorp', rating: 5, comment: 'Zero baseline spikes in our gradient run. Top quality.', date: '2026-03-24' }
    ]
  },
  {
    id: 'meth-lcms',
    name: 'Methanol, HyperGrade for LC-MS',
    brand: 'AuraChem',
    catalogNumber: 'AC-MET-LCMS',
    casNumber: '67-56-1',
    synonyms: ['Methyl Alcohol', 'Carbinol', 'MeOH'],
    formula: 'CH₃OH',
    molecularWeight: 32.04,
    purity: '≥99.99%',
    grade: 'LC-MS Grade',
    category: 'Chemicals',
    subCategory: 'Solvents',
    description: 'Ultra-pure solvent optimized for liquid chromatography-mass spectrometry. Specially tested for low metal contamination, low drift, and high ionization stability.',
    options: [
      { size: '1 L', price: 110.00, sku: 'AC-MET-LC-1L' },
      { size: '4 L', price: 340.00, sku: 'AC-MET-LC-4L' }
    ],
    availability: 'in-stock',
    availabilityDays: 1,
    shippingToday: true,
    physicalState: 'Liquid',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: ['flammable', 'toxic'],
    hStatements: [
      'H225: Highly flammable liquid and vapor',
      'H301: Toxic if swallowed',
      'H311: Toxic in contact with skin',
      'H331: Toxic if inhaled',
      'H370: Causes damage to organs (optic nerve, central nervous system)'
    ],
    pStatements: [
      'P260: Do not breathe dust/fume/gas/mist/vapors/spray.',
      'P280: Wear protective gloves/clothing/eye protection.',
      'P301+P310: IF SWALLOWED: Immediately call a POISON CENTER or doctor.'
    ],
    applications: ['Chromatography', 'Analytical Testing', 'Spectroscopy'],
    industries: ['Pharmaceutical', 'Biotechnology', 'Clinical', 'Environmental Testing'],
    documents: {
      sdsUrl: '#sds-meth-lcms',
      coaUrl: '#coa-meth-lcms',
      tdsUrl: '#tds-meth-lcms'
    },
    reviews: []
  },
  {
    id: 'acet-hplc',
    name: 'Acetonitrile, Gradient Grade for HPLC',
    brand: 'AuraChem',
    catalogNumber: 'AC-ACN-HPLC',
    casNumber: '75-05-8',
    synonyms: ['Methyl Cyanide', 'ACN'],
    formula: 'CH₃CN',
    molecularWeight: 41.05,
    purity: '≥99.9%',
    grade: 'HPLC Grade',
    category: 'Chemicals',
    subCategory: 'Solvents',
    description: 'Acetonitrile for high-performance liquid chromatography. Distilled to restrict UV cut-off, acidity, and particulate counts, ensuring reliable chromatography elution gradients.',
    options: [
      { size: '1 L', price: 145.00, sku: 'AC-ACN-HPLC-1L' },
      { size: '4 L', price: 460.00, sku: 'AC-ACN-HPLC-4L' }
    ],
    availability: 'ships-today',
    availabilityDays: 0,
    shippingToday: true,
    physicalState: 'Liquid',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: ['flammable', 'toxic'],
    hStatements: [
      'H225: Highly flammable liquid and vapor',
      'H302: Harmful if swallowed',
      'H312: Harmful in contact with skin',
      'H319: Causes serious eye irritation',
      'H332: Harmful if inhaled'
    ],
    pStatements: [
      'P210: Keep away from heat, open flames, sparks. No smoking.',
      'P305+P351+P338: IF IN EYES: Rinse cautiously with water.'
    ],
    applications: ['Chromatography', 'Analytical Testing'],
    industries: ['Pharmaceutical', 'Biotechnology', 'Academic Research', 'Environmental Testing'],
    documents: {
      sdsUrl: '#sds-acet-hplc',
      coaUrl: '#coa-acet-hplc',
      tdsUrl: '#tds-acet-hplc'
    },
    reviews: [
      { user: 'Dr. James Miller', rating: 4, comment: 'Consistent purity, prompt delivery. Standard solvent for our lab.', date: '2026-08-10' }
    ]
  },
  {
    id: 'pbs-powder',
    name: 'Phosphate Buffered Saline (PBS) Tablets',
    brand: 'AuraGene',
    catalogNumber: 'AG-PBS-TAB',
    synonyms: ['PBS Buffer', 'Saline Buffer Tablets'],
    purity: '1x PBS working concentration',
    grade: 'Molecular Biology Grade',
    category: 'Life Science',
    subCategory: 'Buffers & Reagents',
    description: 'Convenient tablets designed to dissolve in distilled water to make 100 mL of 1x PBS buffer. Ideal for immunology, cell staining, and wash buffers.',
    options: [
      { size: '100 Tablets', price: 68.00, sku: 'AG-PBS-TAB-100' },
      { size: '500 Tablets', price: 280.00, sku: 'AG-PBS-TAB-500' }
    ],
    availability: 'in-stock',
    availabilityDays: 1,
    shippingToday: true,
    physicalState: 'Solid',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: ['P264: Wash hands thoroughly after handling.'],
    applications: ['Molecular Biology', 'Cell Biology', 'Proteomics', 'Diagnostics'],
    industries: ['Biotechnology', 'Academic Research', 'Clinical', 'Diagnostics'],
    documents: {
      sdsUrl: '#sds-pbs-powder',
      coaUrl: '#coa-pbs-powder',
      tdsUrl: '#tds-pbs-powder'
    },
    reviews: [
      { user: 'Lab Tech Alpha', rating: 5, comment: 'Dissolves quickly, pH is spot-on at 7.4. Saves so much weighing time.', date: '2026-06-18' }
    ]
  },
  {
    id: 'dmem-media',
    name: 'DMEM (Dulbecco\'s Modified Eagle\'s Medium)',
    brand: 'AuraGene',
    catalogNumber: 'AG-DMEM-HG',
    synonyms: ['Cell Culture Media', 'High Glucose DMEM'],
    purity: 'Liquid sterile filtered',
    grade: 'Cell Culture Grade',
    category: 'Life Science',
    subCategory: 'Cell Culture',
    description: 'High glucose (4.5 g/L) formulation with L-glutamine and sodium pyruvate, sterile filtered. Standard media for cell line cultivation.',
    options: [
      { size: '500 mL', price: 29.00, sku: 'AG-DMEM-HG-500M' },
      { size: '6 x 500 mL Pack', price: 155.00, sku: 'AG-DMEM-HG-500M-6P' }
    ],
    availability: 'ships-1-3',
    availabilityDays: 2,
    shippingToday: false,
    physicalState: 'Liquid',
    storageTemperature: 'Refrigerated (2°C to 8°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: [],
    applications: ['Cell Culture', 'Drug Discovery', 'Bioprocessing'],
    industries: ['Biotechnology', 'Pharmaceutical', 'Academic Research'],
    documents: {
      sdsUrl: '#sds-dmem',
      coaUrl: '#coa-dmem',
      tdsUrl: '#tds-dmem'
    },
    reviews: []
  },
  {
    id: 'fbs-sterile',
    name: 'Fetal Bovine Serum (FBS), Certified Heat Inactivated',
    brand: 'AuraGene',
    catalogNumber: 'AG-FBS-CHI',
    synonyms: ['FBS', 'Fetal Calf Serum'],
    purity: 'Triple 0.1 μm sterile filtered',
    grade: 'Stem Cell Approved',
    category: 'Life Science',
    subCategory: 'Cell Culture',
    description: 'Certified heat-inactivated FBS sourced from USDA-approved facilities. Rigorously tested for mycoplasma, viruses, and endotoxins.',
    options: [
      { size: '100 mL', price: 240.00, sku: 'AG-FBS-CHI-100M' },
      { size: '500 mL', price: 890.00, sku: 'AG-FBS-CHI-500M' }
    ],
    availability: 'ships-1-3',
    availabilityDays: 3,
    shippingToday: false,
    physicalState: 'Liquid',
    storageTemperature: 'Frozen (-20°C to -80°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: [],
    applications: ['Cell Culture', 'Stem Cell Biology', 'Immunology', 'Bioprocessing'],
    industries: ['Pharmaceutical', 'Biotechnology', 'Academic Research'],
    documents: {
      sdsUrl: '#sds-fbs',
      coaUrl: '#coa-fbs',
      tdsUrl: '#tds-fbs'
    },
    reviews: [
      { user: 'Principal PI, Stanford', rating: 5, comment: 'Phenomenal cell growth profile. My stem cells remained fully undifferentiated.', date: '2026-07-29' }
    ]
  },
  {
    id: 'taq-pcr-kit',
    name: 'AuraTaq 2X PCR Master Mix',
    brand: 'AuraGene',
    catalogNumber: 'AG-TAQ-MM',
    synonyms: ['Taq Polymerase Mix', 'PCR Kit'],
    purity: 'Enzyme recombinant purity >98%',
    grade: 'Genomics Grade',
    category: 'Life Science',
    subCategory: 'Genomics & PCR',
    description: 'Ready-to-use master mix containing Taq DNA Polymerase, dNTPs, reaction buffer, and loading dye. Requires only templates and primers.',
    options: [
      { size: '200 Reactions', price: 125.00, sku: 'AG-TAQ-MM-200' },
      { size: '1000 Reactions (Bulk)', price: 495.00, sku: 'AG-TAQ-MM-1K' }
    ],
    availability: 'in-stock',
    availabilityDays: 1,
    shippingToday: true,
    physicalState: 'Liquid',
    storageTemperature: 'Frozen (-20°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: [],
    applications: ['Genomics', 'Molecular Biology', 'PCR amplification'],
    industries: ['Academic Research', 'Diagnostics', 'Biotechnology', 'Clinical'],
    documents: {
      sdsUrl: '#sds-taq-pcr',
      coaUrl: '#coa-taq-pcr',
      tdsUrl: '#tds-taq-pcr'
    },
    reviews: []
  },
  {
    id: 'pvdf-membrane',
    name: 'AuraPore PVDF Transfer Membrane',
    brand: 'AuraPore',
    catalogNumber: 'AP-PVDF-045',
    synonyms: ['Western Blot Membrane', 'Polyvinylidene Fluoride Membrane'],
    purity: 'Pore size 0.45 μm',
    grade: 'Western Blot Grade',
    category: 'Filtration',
    subCategory: 'Blotting Membranes',
    description: 'Hydrophobic PVDF membrane offering high protein binding capacity and low backgrounds for protein transfer applications, Western blotting, and amino acid analysis.',
    options: [
      { size: '1 Roll (30cm x 3m)', price: 345.00, sku: 'AP-PVDF-045-3M' },
      { size: '10 Sheets (20cm x 20cm)', price: 160.00, sku: 'AP-PVDF-045-10S' }
    ],
    availability: 'ships-today',
    availabilityDays: 0,
    shippingToday: true,
    physicalState: 'Membrane',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: [],
    applications: ['Proteomics', 'Molecular Biology', 'Immunology'],
    industries: ['Biotechnology', 'Academic Research', 'Diagnostics'],
    documents: {
      sdsUrl: '#sds-pvdf',
      coaUrl: '#coa-pvdf',
      tdsUrl: '#tds-pvdf'
    },
    reviews: [
      { user: 'Dr. Kate B., Yale', rating: 5, comment: 'High signal-to-noise ratio. Very clean Western blots even with low-abundance samples.', date: '2026-04-11' }
    ]
  },
  {
    id: 'syringe-filter-022',
    name: 'AuraPore Syringe Filters, PES, 0.22 μm',
    brand: 'AuraPore',
    catalogNumber: 'AP-SYR-PES22',
    synonyms: ['Disposable syringe filter', 'PES filter'],
    purity: 'Pore size 0.22 μm, Sterile',
    grade: 'Analytical & Media Filtration',
    category: 'Filtration',
    subCategory: 'Syringe Filters',
    description: 'Polyethersulfone (PES) membrane syringe filters, sterile-packaged, low protein binding, high throughput, designed for rapid clarification of aqueous samples, cell culture media, and buffers.',
    options: [
      { size: '50/Pack', price: 95.00, sku: 'AP-SYR-PES22-50' },
      { size: '200/Pack (Bulk)', price: 310.00, sku: 'AP-SYR-PES22-200' }
    ],
    availability: 'in-stock',
    availabilityDays: 1,
    shippingToday: true,
    physicalState: 'Apparatus',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: [],
    applications: ['Filtration', 'Analytical Testing', 'Cell Culture', 'Sample Prep'],
    industries: ['Biotechnology', 'Academic Research', 'Clinical', 'Environmental Testing'],
    documents: {
      sdsUrl: '#sds-syringe-filter',
      coaUrl: '#coa-syringe-filter',
      tdsUrl: '#tds-syringe-filter'
    },
    reviews: [
      { user: 'Lab Manager, Biotech UK', rating: 5, comment: 'Very high flow rates. Lowest extractables we have tested.', date: '2026-05-30' }
    ]
  },
  {
    id: 'micro-pipette-set',
    name: 'AuraPure Professional Adjustable Pipette Set',
    brand: 'AuraPure',
    catalogNumber: 'AP-PIP-SET',
    synonyms: ['Micropipettes', 'Single Channel Pipettes'],
    purity: 'ISO 8655 Calibration Certified',
    grade: 'Precision Liquid Handling',
    category: 'Lab Equipment',
    subCategory: 'Liquid Handling',
    description: 'Set of 4 fully autoclavable, high-precision single channel air-displacement micropipettes. Includes volumes: 0.5-10 μL, 10-100 μL, 20-200 μL, and 100-1000 μL.',
    options: [
      { size: 'Set of 4 (with Stand)', price: 620.00, sku: 'AP-PIP-SET-4' }
    ],
    availability: 'in-stock',
    availabilityDays: 1,
    shippingToday: true,
    physicalState: 'Apparatus',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: [],
    applications: ['Liquid Handling', 'Molecular Biology', 'Cell Biology', 'Genomics'],
    industries: ['Academic Research', 'Biotechnology', 'Clinical', 'Pharmaceutical'],
    documents: {
      sdsUrl: '#sds-pipette',
      coaUrl: '#coa-pipette',
      tdsUrl: '#tds-pipette'
    },
    reviews: [
      { user: 'University Lab PI', rating: 4, comment: 'Highly ergonomic, lightweight. Calibration certificate included was very detailed.', date: '2026-02-14' }
    ]
  },
  {
    id: 'water-system-q',
    name: 'AuraPure Ultra Q-10 Water Purification System',
    brand: 'AuraPure',
    catalogNumber: 'AP-WAT-Q10',
    synonyms: ['Ultrapure Water Purifier', 'Type 1 Water Machine'],
    purity: 'Type 1 Ultrapure Water (18.2 MΩ·cm)',
    grade: 'Analytical & Bioprocess Grade',
    category: 'Lab Equipment',
    subCategory: 'Water Purification',
    description: 'Benchtop water purification system supplying Type 1 (18.2 MΩ·cm at 25°C) ultrapure water directly from a pre-treated source. Includes TOC indicator and UV photo-oxidation cell.',
    options: [
      { size: 'Complete System', price: 4800.00, sku: 'AP-WAT-Q10-SYS' }
    ],
    availability: 'made-to-order',
    availabilityDays: 14,
    shippingToday: false,
    physicalState: 'Apparatus',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: [],
    applications: ['Spectroscopy', 'Chromatography', 'Cell Culture', 'Molecular Biology'],
    industries: ['Pharmaceutical', 'Biotechnology', 'Academic Research', 'Diagnostics'],
    documents: {
      sdsUrl: '#sds-water-system',
      coaUrl: '#coa-water-system',
      tdsUrl: '#tds-water-system'
    },
    reviews: []
  },
  {
    id: 'bioprocess-bag-50l',
    name: 'AuraPharma 2D Sterile Bioprocess Bags, 50L',
    brand: 'AuraPharma',
    catalogNumber: 'AP-BIP-50L',
    synonyms: ['Single-use bioprocess bag', 'Sterile fluid reservoir'],
    purity: 'Sterile Gamma-irradiated',
    grade: 'USP Class VI CGMP compliant',
    category: 'Lab Equipment',
    subCategory: 'Bioprocessing Bags',
    description: 'High-clarity, multi-layer polymer film single-use fluid bag with male/female Luer connectors, designed for GMP sterile fluid transport, buffer formulation, and bioreactor harvesting.',
    options: [
      { size: '5/Pack', price: 540.00, sku: 'AP-BIP-50L-5' },
      { size: '20/Pack (Bulk)', price: 1850.00, sku: 'AP-BIP-50L-20' }
    ],
    availability: 'ships-1-3',
    availabilityDays: 3,
    shippingToday: false,
    physicalState: 'Apparatus',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: [],
    hStatements: [],
    pStatements: [],
    applications: ['Bioprocessing', 'Pharmaceutical Manufacturing'],
    industries: ['Pharmaceutical', 'Biotechnology'],
    documents: {
      sdsUrl: '#sds-bioprocess-bag',
      coaUrl: '#coa-bioprocess-bag',
      tdsUrl: '#tds-bioprocess-bag'
    },
    reviews: []
  },
  {
    id: 'isopropanol-acs',
    name: 'Isopropanol, Absolute, ACS Grade',
    brand: 'AuraChem',
    catalogNumber: 'AC-IPA-995',
    casNumber: '67-63-0',
    synonyms: ['Isopropyl Alcohol', '2-Propanol', 'IPA'],
    formula: 'C₃H₇OH',
    molecularWeight: 60.10,
    purity: '≥99.5%',
    grade: 'ACS Grade',
    category: 'Chemicals',
    subCategory: 'Solvents',
    description: 'Excellent standard solvent for organic synthesis, molecular biological nucleic acid precipitation, and chemical testing.',
    options: [
      { size: '1 L', price: 38.00, sku: 'AC-IPA-995-1L' },
      { size: '4 L', price: 135.00, sku: 'AC-IPA-995-4L' }
    ],
    availability: 'ships-today',
    availabilityDays: 0,
    shippingToday: true,
    physicalState: 'Liquid',
    storageTemperature: 'Ambient (15°C to 25°C)',
    hazardPictograms: ['flammable', 'harmful'],
    hStatements: [
      'H225: Highly flammable liquid and vapor',
      'H319: Causes serious eye irritation',
      'H336: May cause drowsiness or dizziness'
    ],
    pStatements: [
      'P210: Keep away from ignition sources. No smoking.',
      'P305+P351+P338: Rinse cautiously with water for several minutes.'
    ],
    applications: ['Spectroscopy', 'Synthesis', 'Cleaning', 'Sample Prep'],
    industries: ['Pharmaceutical', 'Biotechnology', 'Academic Research'],
    documents: {
      sdsUrl: '#sds-ipa',
      coaUrl: '#coa-ipa',
      tdsUrl: '#tds-ipa'
    },
    reviews: []
  }
];

export const categories = [
  { name: 'Chemicals', count: 3250 },
  { name: 'Reagents', count: 1820 },
  { name: 'Life Science', count: 4890 },
  { name: 'Analytical', count: 1250 },
  { name: 'Filtration', count: 980 },
  { name: 'Lab Equipment', count: 640 }
];

export const applications = [
  'Molecular Biology',
  'Cell Biology',
  'Microbiology',
  'Chromatography',
  'Spectroscopy',
  'Proteomics',
  'Genomics',
  'Cell Culture',
  'Drug Discovery',
  'Bioprocessing',
  'Pharmaceutical Manufacturing',
  'Environmental Testing',
  'Food & Beverage Testing'
];

export const industries = [
  'Pharmaceutical',
  'Biotechnology',
  'Academic Research',
  'Clinical',
  'Food & Beverage',
  'Environmental',
  'Chemical Manufacturing',
  'Diagnostics'
];
