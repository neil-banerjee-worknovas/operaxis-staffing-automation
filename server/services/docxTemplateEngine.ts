import { spawn } from 'child_process';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { randomUUID } from 'crypto';

// Enhanced resume JSON schema for template injection
export interface EnhancedResumeData {
  header: {
    name: string;
    email: string;
    phone: string;
    location?: string;
    linkedin?: string;
  };
  summary: string;
  skills: string[];
  experience: Array<{
    company: string;
    title: string;
    dates: string;
    location?: string;
    bullets: string[];
  }>;
  education: Array<{
    school: string;
    degree?: string;
    year?: string;
  }>;
  certifications?: string[];
  score: number; // For filename only, not in content
}

// Python script to inject data into DOCX template
const DOCX_INJECTION_SCRIPT = `
import sys
import json
from docx import Document
from docx.shared import Inches, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH
import os

def inject_resume_data(template_path, output_path, resume_data):
    """Inject enhanced resume data into WorkNovas DOCX template"""
    try:
        # Load the WorkNovas template
        doc = Document(template_path)
        
        # Extract resume data
        header = resume_data['header']
        summary = resume_data['summary']
        skills = resume_data['skills']
        experience = resume_data['experience']
        education = resume_data['education']
        certifications = resume_data.get('certifications', [])
        
        # Clear existing content but keep header/footer
        # Find the main content area (after header, before footer)
        content_start_index = 0
        for i, paragraph in enumerate(doc.paragraphs):
            if 'WorkNovas' in paragraph.text and 'Technologies' in paragraph.text:
                content_start_index = i + 1
                break
        
        # Remove existing content paragraphs (preserve template structure)
        paragraphs_to_remove = []
        for i in range(content_start_index, len(doc.paragraphs)):
            para = doc.paragraphs[i]
            if 'WorkNovas' not in para.text and 'Austin' not in para.text:
                paragraphs_to_remove.append(para)
        
        for para in paragraphs_to_remove:
            para.clear()
        
        # Find insertion point after WorkNovas header
        insertion_paragraph = None
        for para in doc.paragraphs:
            if para.text.strip() == '':
                insertion_paragraph = para
                break
        
        if not insertion_paragraph:
            insertion_paragraph = doc.add_paragraph()
        
        # Insert candidate header
        name_para = doc.add_paragraph()
        name_run = name_para.add_run(header['name'])
        name_run.font.size = Pt(18)
        name_run.bold = True
        name_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
        
        contact_para = doc.add_paragraph()
        contact_text = f"{header['email']} | {header['phone']}"
        if header.get('location'):
            contact_text += f" | {header['location']}"
        if header.get('linkedin'):
            contact_text += f" | {header['linkedin']}"
        contact_para.add_run(contact_text)
        contact_para.alignment = WD_ALIGN_PARAGRAPH.CENTER
        
        # Add spacing
        doc.add_paragraph()
        
        # Professional Summary
        summary_heading = doc.add_paragraph()
        summary_run = summary_heading.add_run('PROFESSIONAL SUMMARY')
        summary_run.font.size = Pt(12)
        summary_run.bold = True
        
        summary_para = doc.add_paragraph()
        summary_para.add_run(summary)
        
        doc.add_paragraph()
        
        # Core Skills
        skills_heading = doc.add_paragraph()
        skills_run = skills_heading.add_run('CORE SKILLS')
        skills_run.font.size = Pt(12)
        skills_run.bold = True
        
        # Limit skills to 15 max and format nicely
        limited_skills = skills[:15] if len(skills) > 15 else skills
        skills_text = ' • '.join(limited_skills)
        skills_para = doc.add_paragraph()
        skills_para.add_run(skills_text)
        
        doc.add_paragraph()
        
        # Professional Experience
        exp_heading = doc.add_paragraph()
        exp_run = exp_heading.add_run('PROFESSIONAL EXPERIENCE')
        exp_run.font.size = Pt(12)
        exp_run.bold = True
        
        for exp in experience:
            # Job title and company
            job_para = doc.add_paragraph()
            title_run = job_para.add_run(f"{exp['title']} | {exp['company']}")
            title_run.bold = True
            
            # Dates (right-aligned)
            dates_para = doc.add_paragraph()
            dates_para.add_run(exp['dates'])
            dates_para.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            
            # Bullets (max 2 lines each)
            for bullet in exp['bullets']:
                bullet_para = doc.add_paragraph()
                bullet_run = bullet_para.add_run(f"• {bullet}")
                # Ensure bullets are ≤2 lines by truncating if needed
                if len(bullet) > 90:
                    truncated = bullet[:87] + "..."
                    bullet_run.text = f"• {truncated}"
            
            doc.add_paragraph()  # Spacing between jobs
        
        # Education
        if education:
            edu_heading = doc.add_paragraph()
            edu_run = edu_heading.add_run('EDUCATION')
            edu_run.font.size = Pt(12)
            edu_run.bold = True
            
            for edu in education:
                edu_para = doc.add_paragraph()
                edu_text = edu['school']
                if edu.get('degree'):
                    edu_text = f"{edu['degree']}, {edu_text}"
                if edu.get('year'):
                    edu_text += f" | {edu['year']}"
                edu_para.add_run(edu_text)
        
        # Certifications
        if certifications:
            doc.add_paragraph()
            cert_heading = doc.add_paragraph()
            cert_run = cert_heading.add_run('CERTIFICATIONS')
            cert_run.font.size = Pt(12)
            cert_run.bold = True
            
            for cert in certifications:
                cert_para = doc.add_paragraph()
                cert_para.add_run(f"• {cert}")
        
        # Save the populated template
        doc.save(output_path)
        print(f"SUCCESS: {output_path}")
        return True
        
    except Exception as e:
        print(f"ERROR: {str(e)}")
        return False

if __name__ == "__main__":
    if len(sys.argv) != 4:
        print("ERROR: Usage: python script.py <template_path> <output_path> <json_data>")
        sys.exit(1)
    
    template_path = sys.argv[1]
    output_path = sys.argv[2]
    json_data = sys.argv[3]
    
    try:
        resume_data = json.loads(json_data)
        success = inject_resume_data(template_path, output_path, resume_data)
        sys.exit(0 if success else 1)
    except Exception as e:
        print(f"ERROR: {str(e)}")
        sys.exit(1)
`;

// Convert DOCX to PDF using LibreOffice headless (Linux-compatible)
const DOCX_TO_PDF_SCRIPT = `
import sys
import subprocess
import os

def convert_docx_to_pdf(docx_path, pdf_path):
    """Convert DOCX to PDF using LibreOffice headless ensuring ATS compatibility"""
    try:
        # Get output directory
        output_dir = os.path.dirname(pdf_path)
        
        # Use LibreOffice headless mode for conversion
        cmd = [
            'libreoffice',
            '--headless',
            '--convert-to', 'pdf',
            '--outdir', output_dir,
            docx_path
        ]
        
        result = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
        
        if result.returncode == 0:
            # LibreOffice generates PDF with same name as DOCX
            docx_basename = os.path.splitext(os.path.basename(docx_path))[0]
            generated_pdf = os.path.join(output_dir, f"{docx_basename}.pdf")
            
            # Rename to desired filename if different
            if generated_pdf != pdf_path and os.path.exists(generated_pdf):
                os.rename(generated_pdf, pdf_path)
            
            if os.path.exists(pdf_path):
                print(f"SUCCESS: {pdf_path}")
                return True
            else:
                print(f"ERROR: PDF not generated at {pdf_path}")
                return False
        else:
            print(f"ERROR: LibreOffice conversion failed: {result.stderr}")
            return False
            
    except subprocess.TimeoutExpired:
        print("ERROR: LibreOffice conversion timed out")
        return False
    except Exception as e:
        print(f"ERROR: {str(e)}")
        return False

if __name__ == "__main__":
    if len(sys.argv) != 3:
        print("ERROR: Usage: python script.py <docx_path> <pdf_path>")
        sys.exit(1)
    
    docx_path = sys.argv[1]
    pdf_path = sys.argv[2]
    
    success = convert_docx_to_pdf(docx_path, pdf_path)
    sys.exit(0 if success else 1)
`;

// Service class for DOCX template processing
export class DocxTemplateEngine {
  private tempDir: string;
  private templatePath: string;

  constructor() {
    this.tempDir = tmpdir();
    this.templatePath = join(process.cwd(), 'attached_assets', 'WorkNovas_AI_CareerOptimizer_Template_1758692029220.docx');
  }

  // Generate enhanced resume using DOCX template
  async generateEnhancedResumePDF(resumeData: EnhancedResumeData): Promise<Buffer> {
    const tempId = randomUUID();
    const tempDocxPath = join(this.tempDir, `worknovas_resume_${tempId}.docx`);
    const tempPdfPath = join(this.tempDir, `worknovas_resume_${tempId}.pdf`);
    const injectionScriptPath = join(this.tempDir, `inject_${tempId}.py`);
    const conversionScriptPath = join(this.tempDir, `convert_${tempId}.py`);

    try {
      // Write Python scripts to temp files
      await fs.writeFile(injectionScriptPath, DOCX_INJECTION_SCRIPT);
      await fs.writeFile(conversionScriptPath, DOCX_TO_PDF_SCRIPT);

      // Step 1: Inject resume data into DOCX template
      const injectionResult = await this.runPythonScript(
        injectionScriptPath,
        [this.templatePath, tempDocxPath, JSON.stringify(resumeData)]
      );

      if (!injectionResult.success) {
        throw new Error(`DOCX injection failed: ${injectionResult.error}`);
      }

      // Step 2: Convert populated DOCX to PDF
      const conversionResult = await this.runPythonScript(
        conversionScriptPath,
        [tempDocxPath, tempPdfPath]
      );

      if (!conversionResult.success) {
        throw new Error(`PDF conversion failed: ${conversionResult.error}`);
      }

      // Read the generated PDF
      const pdfBuffer = await fs.readFile(tempPdfPath);

      // Cleanup temp files
      await this.cleanup([tempDocxPath, tempPdfPath, injectionScriptPath, conversionScriptPath]);

      return pdfBuffer;

    } catch (error) {
      // Cleanup on error
      await this.cleanup([tempDocxPath, tempPdfPath, injectionScriptPath, conversionScriptPath]);
      throw error;
    }
  }

  // Generate filename with score for metadata
  generateFilename(candidateName: string, score: number): string {
    const cleanName = candidateName.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '_');
    return `WorkNovas_EnhancedResume_${cleanName}_${score}.pdf`;
  }

  // Run Python script with arguments
  private async runPythonScript(scriptPath: string, args: string[]): Promise<{
    success: boolean;
    output: string;
    error: string;
  }> {
    return new Promise((resolve) => {
      const python = spawn('python3', [scriptPath, ...args]);
      let stdout = '';
      let stderr = '';

      python.stdout.on('data', (data) => {
        stdout += data.toString();
      });

      python.stderr.on('data', (data) => {
        stderr += data.toString();
      });

      python.on('close', (code) => {
        resolve({
          success: code === 0,
          output: stdout.trim(),
          error: stderr.trim()
        });
      });
    });
  }

  // Cleanup temp files
  private async cleanup(filePaths: string[]): Promise<void> {
    for (const filePath of filePaths) {
      try {
        await fs.unlink(filePath);
      } catch (error) {
        // Ignore cleanup errors
      }
    }
  }
}

// Parse resume text into structured data for template injection
export function parseResumeTextToStructuredData(resumeText: string, score: number): EnhancedResumeData {
  const lines = resumeText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  
  // Initialize structured data
  const resumeData: EnhancedResumeData = {
    header: {
      name: 'Professional Candidate',
      email: 'candidate@email.com',
      phone: '(000) 000-0000'
    },
    summary: '',
    skills: [],
    experience: [],
    education: [],
    score: score
  };

  let currentSection = '';
  let currentExperience: any = null;
  let bullets: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const upperLine = line.toUpperCase();

    // Extract header information (first few lines)
    if (i === 0 && !line.includes('@') && !line.includes('PHONE') && !line.includes('EMAIL')) {
      resumeData.header.name = line;
      continue;
    }

    // Extract contact information
    if (line.includes('@')) {
      const emailMatch = line.match(/[\w.-]+@[\w.-]+\.\w+/);
      if (emailMatch) resumeData.header.email = emailMatch[0];
    }
    if (line.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/)) {
      const phoneMatch = line.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
      if (phoneMatch) resumeData.header.phone = phoneMatch[0];
    }

    // Identify sections
    if (upperLine.includes('PROFESSIONAL SUMMARY') || upperLine.includes('SUMMARY')) {
      currentSection = 'summary';
      continue;
    }
    if (upperLine.includes('TECHNICAL SKILLS') || upperLine.includes('CORE SKILLS') || upperLine.includes('SKILLS')) {
      currentSection = 'skills';
      continue;
    }
    if (upperLine.includes('PROFESSIONAL EXPERIENCE') || upperLine.includes('EXPERIENCE') || upperLine.includes('WORK HISTORY')) {
      currentSection = 'experience';
      continue;
    }
    if (upperLine.includes('EDUCATION')) {
      currentSection = 'education';
      continue;
    }
    if (upperLine.includes('CERTIFICATIONS')) {
      currentSection = 'certifications';
      continue;
    }

    // Process content based on current section
    switch (currentSection) {
      case 'summary':
        if (line && !upperLine.includes('SUMMARY')) {
          resumeData.summary += (resumeData.summary ? ' ' : '') + line;
        }
        break;

      case 'skills':
        if (line.includes('•') || line.includes('*') || line.includes('-')) {
          const skillsFromLine = line.split(/[•*-]/).map(s => s.trim()).filter(s => s.length > 0);
          resumeData.skills.push(...skillsFromLine);
        } else if (line.includes(',')) {
          const skillsFromLine = line.split(',').map(s => s.trim()).filter(s => s.length > 0);
          resumeData.skills.push(...skillsFromLine);
        } else if (line && !upperLine.includes('SKILLS')) {
          resumeData.skills.push(line);
        }
        break;

      case 'experience':
        // Check if this is a new job (contains company name and dates)
        if (line.includes('|') || line.match(/\d{4}/) || (!line.startsWith('•') && !line.startsWith('*') && !line.startsWith('-') && line.length > 10)) {
          // Save previous experience if exists
          if (currentExperience && bullets.length > 0) {
            currentExperience.bullets = bullets;
            resumeData.experience.push(currentExperience);
            bullets = [];
          }

          // Parse new experience
          const parts = line.split('|').map(p => p.trim());
          currentExperience = {
            title: parts[0] || 'Professional Role',
            company: parts[1] || 'Technology Company',
            dates: parts[2] || '2020-Present',
            bullets: []
          };
        } else if (line.startsWith('•') || line.startsWith('*') || line.startsWith('-')) {
          bullets.push(line.replace(/^[•*-]\s*/, ''));
        } else if (line && currentExperience) {
          bullets.push(line);
        }
        break;

      case 'education':
        if (line && !upperLine.includes('EDUCATION')) {
          const eduParts = line.split('|').map(p => p.trim());
          resumeData.education.push({
            school: eduParts[0] || line,
            degree: eduParts[1] || undefined,
            year: eduParts[2] || undefined
          });
        }
        break;

      case 'certifications':
        if (line && !upperLine.includes('CERTIFICATIONS')) {
          if (!resumeData.certifications) resumeData.certifications = [];
          resumeData.certifications.push(line.replace(/^[•*-]\s*/, ''));
        }
        break;
    }
  }

  // Add final experience if exists
  if (currentExperience && bullets.length > 0) {
    currentExperience.bullets = bullets;
    resumeData.experience.push(currentExperience);
  }

  // Enhance with defaults if needed
  if (!resumeData.summary) {
    resumeData.summary = `Accomplished professional with extensive experience in technology solutions. Proven track record of delivering high-quality results and driving organizational success through innovative approaches and technical expertise.`;
  }

  if (resumeData.skills.length === 0) {
    resumeData.skills = ['Technology Solutions', 'Project Management', 'Team Leadership', 'Process Improvement'];
  }

  // Limit skills to 15 max per specification
  if (resumeData.skills.length > 15) {
    resumeData.skills = resumeData.skills.slice(0, 15);
  }

  return resumeData;
}