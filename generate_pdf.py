import sys
from fpdf import FPDF

class ScientificPDF(FPDF):
    def header(self):
        # Header bar
        self.set_fill_color(10, 92, 102) # LabNexa Deep Teal
        self.rect(0, 0, 210, 15, 'F')
        
        # Header text
        self.set_text_color(255, 255, 255)
        self.set_font('Helvetica', 'B', 10)
        self.cell(0, -6, 'LABNEXA - TECHNICAL PLATFORM OVERVIEW', 0, 0, 'L')
        self.ln(10)
        
    def footer(self):
        self.set_y(-15)
        self.set_font('Helvetica', 'I', 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f'Page {self.page_no()} | LabNexa Inc. | Regulatory Sourcing Documentation', 0, 0, 'C')

def build_pdf():
    pdf = ScientificPDF()
    pdf.set_margins(20, 20, 20)
    pdf.add_page()
    
    # Title Section
    pdf.ln(10)
    pdf.set_text_color(15, 23, 42) # Slate 900
    pdf.set_font('Helvetica', 'B', 18)
    pdf.multi_cell(0, 8, 'A Technical Overview of the LabNexa Sourcing Platform')
    
    pdf.set_font('Helvetica', 'B', 11)
    pdf.set_text_color(10, 92, 102) # Teal
    pdf.cell(0, 8, 'Integrated Search Indexes, Material Verification, and B2B Procurement Workflows', 0, 1, 'L')
    
    # horizontal divider line
    pdf.set_draw_color(200, 200, 200)
    pdf.line(20, 48, 190, 48)
    pdf.ln(8)
    
    # Abstract
    pdf.set_fill_color(245, 247, 250)
    pdf.set_font('Helvetica', 'I', 9)
    pdf.set_text_color(71, 85, 105)
    pdf.multi_cell(0, 5, 'Abstract: This document details the architectural interfaces, technical indexing pipelines, and compliance verification frameworks integrated into the LabNexa marketplace. Engineered to reduce friction in supply lines, the platform unifies molecular characterization, GHS compliance documentation, and multi-step institutional quote-to-order protocols.', fill=True)
    pdf.ln(6)
    
    # Section 1: Search & Compound Indexing
    pdf.set_text_color(15, 23, 42)
    pdf.set_font('Helvetica', 'B', 12)
    pdf.cell(0, 8, '1. Compound Search & Registry Indexing', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5, 'To facilitate rapid chemical identification, LabNexa integrates multi-parameter type-ahead indexing. Scientists can query the catalog using standard name identifiers, synonyms, chemical formulas, and CAS Registry Numbers. The search database maps common aliases (e.g., "EtOH" for Ethyl Alcohol) to absolute catalog files, preventing zero-result events during raw experimental queries.')
    pdf.ln(4)
    
    # Section 2: Technical Specifications & GHS Compliance
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '2. Analytical Characterization & Safety Compliance', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5, 'Each Product Detail Page (PDP) serves as a structured technical datasheet. Materials are cataloged with certified analytical limits, including assay purity percentages, water content (Karl Fischer), density, and melting point intervals. For cellular reagents and enzymes, approvals are cross-referenced to stem cell suitability or genomic grade standards.')
    pdf.ln(3)
    pdf.multi_cell(0, 5, 'Safety information complies with GHS specifications, displaying hazard classifications (H-statements) and precautionary codes (P-statements) alongside hazard pictograms (e.g., Flammable, Toxic, Corrosive) and direct access to Safety Data Sheet (SDS) documents.')
    pdf.ln(4)
    
    # Section 3: B2B Sourcing & Quote Workflows
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '3. Institutional Procurement & Quote Workflows', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5, 'Institutional sourcing involves specific pricing rules, tax exemption codes (GSTIN/VAT), and multi-user approvals. The platform provides two core workflows:')
    pdf.ln(2)
    
    pdf.set_font('Helvetica', 'B', 10)
    pdf.cell(10, 5, '', 0, 0)
    pdf.cell(0, 5, '- Bulk Quick Order Grid: Direct parsing of pasted CSV catalog files to cart.', 0, 1, 'L')
    pdf.cell(10, 5, '', 0, 0)
    pdf.cell(0, 5, '- Quote-to-Order Pipeline: Submitting carts for custom contract negotiation.', 0, 1, 'L')
    pdf.ln(3)
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5, 'Through the Admin Controller, quotes are reviewed, and custom price overrides are released to the user portal, enabling Net-30 invoice purchases.')
    pdf.ln(4)
    
    # Section 4: Audit Preparedness
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '4. Document Vault & Quality Audits', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5, 'To support laboratory quality audits, the Document Vault compiles lot-level Certificates of Analysis (COA) for all purchases. Scientists can enter batch/lot reference numbers directly to verify batch analytical tolerances against experimental baselines, ensuring full compliance and reproducibility.')
    
    pdf.output('LabNexa_Platform_Overview.pdf')
    print("PDF Compiled successfully!")

if __name__ == '__main__':
    build_pdf()
