import sys
from fpdf import FPDF

class SimpleWalkthroughPDF(FPDF):
    def header(self):
        self.set_fill_color(0, 126, 138) # LabNexa Light Teal
        self.rect(0, 0, 210, 15, 'F')
        
        self.set_text_color(255, 255, 255)
        self.set_font('Helvetica', 'B', 10)
        self.cell(0, -6, 'LABNEXA - SIMPLE WEBSITE TOUR', 0, 0, 'L')
        self.ln(10)
        
    def footer(self):
        self.set_y(-15)
        self.set_font('Helvetica', 'I', 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f'Page {self.page_no()} | LabNexa | Simple User Guide', 0, 0, 'C')

def build_pdf():
    pdf = SimpleWalkthroughPDF()
    pdf.set_margins(20, 20, 20)
    pdf.add_page()
    
    # Title Section
    pdf.ln(10)
    pdf.set_text_color(15, 23, 42) # Slate 900
    pdf.set_font('Helvetica', 'B', 18)
    pdf.multi_cell(0, 8, 'A Simple Tour of the LabNexa Website')
    
    pdf.set_font('Helvetica', 'B', 11)
    pdf.set_text_color(0, 126, 138) # Teal
    pdf.cell(0, 8, 'How scientists and buyers shop for lab supplies easily!', 0, 1, 'L')
    
    # divider
    pdf.set_draw_color(220, 220, 220)
    pdf.line(20, 48, 190, 48)
    pdf.ln(8)
    
    # Intro
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5.5, 'Welcome to LabNexa! This website is like a giant online store - similar to Amazon - but instead of toys or clothes, it sells scientific tools, reagents, and chemicals to real scientists, lab managers, and universities.')
    pdf.ln(4)
    
    # 1. Characters
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '1. Play Different Characters (The Role Switcher)', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5.5, 'At the top of the website, there is a drop-down menu that lets you switch between different roles to see how each person shops:')
    pdf.ln(2)
    pdf.cell(10, 5, '', 0, 0)
    pdf.multi_cell(0, 5, '- Researcher: A scientist looking for pure compounds for experiments.\n- Lab Manager: Keeps the lab cabinets fully stocked with supplies.\n- Procurement: The finance buyer who manages bulk orders.\n- Admin: The store manager who can change prices and approve discounts.')
    pdf.ln(4)
    
    # 2. Smart Search
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '2. The Super Smart Search Bar', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5.5, 'Scientists do not have to click through folders to find things. They can type what they need in the search bar. They can even type a CAS Number - which is like a unique barcode or fingerprint number for every chemical in the world - and the website will find the exact match instantly.')
    pdf.ln(4)
    
    # 3. Compare Grid
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '3. Side-by-Side Product Comparison', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5.5, 'Unsure which product is best? Check the compare box on up to 4 items. The website places them side-by-side in a table, highlighting differences and showing helpful badges like "Highest Purity" or "Best Value" to help you choose.')
    pdf.ln(4)
    
    # 4. Quick Order
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '4. Quick Order: Copy & Paste', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5.5, 'If you have a long list of items in an Excel sheet, you do not need to type them one-by-one. Go to the Quick Order page, copy-paste your list of codes, and click "Parse". The website verifies them and adds them to your cart in a single click.')
    pdf.ln(4)
    
    # 5. Quote Bargaining
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '5. Ask for Discounts (B2B Quote Workflow)', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5.5, 'Because labs buy in bulk, they can ask for custom discounts. In the cart, click "Request a Quote". Switch your role to Admin at the top, type in a cheaper negotiated rate, and send it back. The buyer can review and approve it inside their dashboard.')
    pdf.ln(4)
    
    # 6. Safety Papers
    pdf.set_font('Helvetica', 'B', 12)
    pdf.set_text_color(15, 23, 42)
    pdf.cell(0, 8, '6. Document Vault', 0, 1, 'L')
    
    pdf.set_font('Helvetica', '', 10)
    pdf.set_text_color(51, 65, 85)
    pdf.multi_cell(0, 5.5, 'Chemicals need safety forms. The Document Vault keeps track of bought items. Scientists can type in a lot/batch code (like "LOT-2026-X41") to verify safety certificates or download SDS sheets.')
    
    pdf.output('LabNexa_Simple_Walkthrough.pdf')
    print("Simple PDF Compiled successfully!")

if __name__ == '__main__':
    build_pdf()
