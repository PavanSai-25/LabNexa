export interface KnowledgeArticle {
  id: string;
  type: 'Protocol' | 'Application Note' | 'Technical Guide' | 'Tutorial';
  title: string;
  summary: string;
  content: string;
  applications: string[];
  industries: string[];
  productsReferenced: string[]; // Product catalog numbers
  publishedDate: string;
  author: string;
}

export const knowledgeArticles: KnowledgeArticle[] = [
  {
    id: 'art-hplc-prep',
    type: 'Application Note',
    title: 'Optimizing Mobile Phase Preparation for High-Performance Liquid Chromatography (HPLC)',
    summary: 'A step-by-step guideline detailing clean mobile phase preparation to reduce baseline noise, prevent peak tailing, and prolong HPLC column lifespan.',
    content: `
### Introduction
High-Performance Liquid Chromatography (HPLC) is a core analytical methodology in pharmaceutical quality control and research. The quality of the solvent mobile phase directly determines chromatogram resolution, peak baseline integrity, and system stability. Contaminants such as trace minerals, organic microbes, or particulate matter introduce background noise, baseline drift, and capillary blockage.

### Reagents and Equipment Required
* **Acetonitrile, Gradient Grade for HPLC** ([AC-ACN-HPLC](ref))
* **Ethanol, Gradient Grade for HPLC** ([AC-ETH-HPLC](ref))
* **AuraPure Ultra Q-10 Water System** supplying Type 1 Water (18.2 MΩ·cm)
* **AuraPore Syringe Filters, PES, 0.22 μm** ([AP-SYR-PES22](ref))
* Analytical balance and sterile borosilicate glass bottles.

### Preparation Protocol
1. **Solvent Purity Checks**: Always check the batch specification or COA of organic solvents before compounding. Low grade solvents may possess UV-absorbing impurities.
2. **Buffering and pH Adjustments**: Formulate buffers using high purity salts. Always filter the aqueous buffer phase using 0.22 μm membranes (e.g. PES filter AP-SYR-PES22) prior to mixing with organic phases. Solid crystals can damage injector rotors and plunger seals.
3. **Degassing**: Perform vacuum degas or helium sparge for 10-15 minutes. Dissolved oxygen causes bubble formulation inside pump chambers and spectrophotometer flow cells, appearing as rhythmic cyclic baseline spikes.
4. **Storage Guidelines**: Store aqueous phases at 4°C and discard after 24-48 hours to avoid microbial film creation. Store organic phases in closed borosilicate glass containers under ambient conditions.

### Results
By replacing standard general-purpose solvents with **AuraChem Gradient HPLC Solvents**, baseline drift was reduced by 72% under a water-acetonitrile gradient, and column backpressure remained constant over 1,500 injection runs.
    `,
    applications: ['Chromatography', 'Analytical Testing'],
    industries: ['Pharmaceutical', 'Biotechnology', 'Clinical'],
    productsReferenced: ['AC-ACN-HPLC', 'AC-ETH-HPLC', 'AP-SYR-PES22', 'AP-WAT-Q10'],
    publishedDate: '2026-04-18',
    author: 'Dr. Evelyn Vance, Head of Analytical Applications'
  },
  {
    id: 'art-western-blot',
    type: 'Protocol',
    title: 'High-Performance Protein Transfer Protocol for Western Blotting with PVDF Membranes',
    summary: 'A robust blotting procedure optimized for low-abundance proteins using hydrophobic PVDF membranes to maximize capture and minimize non-specific background binding.',
    content: `
### Background
Western blotting is the standard method for qualitative and semi-quantitative protein expression assessment. Protein transfer from polyacrylamide gel to solid support membranes requires balanced field strength, buffer conditions, and membrane affinity. PVDF membranes provide high binding capacity (up to 340 μg/cm²) but require specific activation steps due to their hydrophobic characteristics.

### Reagent Setup
* **Transfer Membrane**: [AuraPore PVDF Transfer Membrane](ref) (AP-PVDF-045)
* **Washing Buffer**: PBS Buffer prepared from [AuraGene PBS Tablets](ref) (AG-PBS-TAB)
* **Activation Solvent**: [AuraChem Ethanol ACS Grade](ref) (AC-ETH-998)
* **Transfer Buffer**: 25 mM Tris, 192 mM Glycine, 20% v/v Ethanol (Absolute)

### Protocol Steps
1. **Membrane Pre-wetting**: PVDF is naturally hydrophobic. Pre-wet the membrane by immersing it in absolute ethanol (AC-ETH-998) for 15-30 seconds until the color becomes translucent. Transfer to ultrapure water for 2 minutes, then equilibrate in Transfer Buffer for 5 minutes.
2. **Gel Equilibrate**: Soak the run polyacrylamide gel in Transfer Buffer for 10 minutes to wash away electrophoresis salts and prevent gel shrinkage or expansion during transfer.
3. **Sandwich Assembly**: Stack standard components in the following sequence from Anode (+) to Cathode (-):
   - Sponge Pad (pre-wetted)
   - 3 sheets of Filter Paper
   - Wet PVDF Membrane (AP-PVDF-045)
   - Polyacrylamide Gel
   - 3 sheets of Filter Paper
   - Sponge Pad
   *Roll out bubbles gently using a clean roller after putting each layer.*
4. **Transfer Conditions**: Run at constant 100V for 60-90 minutes at 4°C, or at 30V overnight. Keep buffer temperature below 15°C to avoid protein heat degradation.
5. **Membrane Washing**: Rinse blot 3 times in 1x PBS Wash Buffer for 10 minutes each prior to starting the blocking cycle.

### Troubleshooting Tips
* **No signal**: Check transfer field polarity; ensure the membrane is between the gel and the positive electrode. Confirm pre-wetting occurred correctly.
* **Splotchy backgrounds**: Trapped air bubbles blocking current lines. Ensure rigorous bubble rolling during sandwich build.
    `,
    applications: ['Proteomics', 'Molecular Biology', 'Cell Biology'],
    industries: ['Academic Research', 'Biotechnology', 'Clinical'],
    productsReferenced: ['AP-PVDF-045', 'AG-PBS-TAB', 'AC-ETH-998'],
    publishedDate: '2026-06-02',
    author: 'Marcus Vance, PhD, Proteomics Core Manager'
  }
];

export const supportFaqs = [
  {
    question: 'How do I download a Certificate of Analysis (COA) for my product lot?',
    answer: 'Go to the Technical Document Center or the PDP page. In the Documents section, enter the batch/lot number found on your product packaging (e.g., LOT-2026-X41) and press Download. A PDF or structured data file will download immediately. You can also access purchased COAs in your User Dashboard Document Vault.'
  },
  {
    question: 'What is the shipping procedure for refrigerated or frozen biological reagents?',
    answer: 'Reagents requiring cold chain storage (e.g., Fetal Bovine Serum AG-FBS-CHI or Taq Polymerase AG-TAQ-MM) are shipped in insulated polystyrene containers packed with dry ice or gel cold packs. Cold chain items are only shipped Monday through Wednesday to avoid warehouse storage over weekends. Estimated shipping date is calculated during checkout.'
  },
  {
    question: 'How does the B2B Quick Order system handle bulk CSV catalog imports?',
    answer: 'Our Quick Order page allows copying and pasting comma-separated or tab-separated tables containing Catalog Number and Quantity columns. The parser validates the catalog numbers against the active database in real-time, displays stock indicators, applies volume contract pricing, and allows adding all valid items to the cart in a single click.'
  },
  {
    question: 'How do institutional purchasing agreements and PO billing work?',
    answer: 'During checkout, procurement teams can select "Purchase Order / Invoice Billing" as the payment method. Enter your corporate/academic PO reference number and upload the PO PDF. The order enters a verification hold, is matched against institutional discount tiers, and invoices are net-30 terms post-shipment.'
  }
];
