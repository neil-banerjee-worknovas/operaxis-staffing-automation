import mammoth from 'mammoth';
import { readFileSync } from 'fs';
import { join } from 'path';

// WorkNovas branding constants
export const WORKNOVAS_BRANDING = {
  companyName: "WorkNovas Technologies",
  tagline: "Streamlining technology, Driving results",
  address: "Austin, TX",
  footer: "WorkNovas Technologies - Austin, TX - Streamlining technology, Driving results",
  headerLogo: "WorkNovas Technologies",
  brandColor: "#0A5CD7", // Primary blue from brand kit
  filenamePrefx: "WorkNovas_EnhancedResume"
};

// Template parsing and structure
export interface WorkNovasResumeTemplate {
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
}

// Parse the WorkNovas DOCX template
export async function parseWorkNovasTemplate(): Promise<string> {
  try {
    const templatePath = join(process.cwd(), 'attached_assets', 'WorkNovas_AI_CareerOptimizer_Template_1758690766747.docx');
    const buffer = readFileSync(templatePath);
    
    const result = await mammoth.convertToHtml({ buffer });
    return result.value;
  } catch (error) {
    console.error('Failed to parse WorkNovas template:', error);
    // Return default template structure if parsing fails
    return getDefaultWorkNovasTemplate();
  }
}

// Default WorkNovas template if DOCX parsing fails
function getDefaultWorkNovasTemplate(): string {
  return `
    <div class="worknovas-template">
      <header class="worknovas-header">
        <h1>WorkNovas Technologies</h1>
        <p>Streamlining technology, Driving results</p>
      </header>
      
      <div class="resume-content">
        {{RESUME_CONTENT}}
      </div>
      
      <footer class="worknovas-footer">
        <p>WorkNovas Technologies - Austin, TX - Streamlining technology, Driving results</p>
      </footer>
    </div>
  `;
}

// Generate enterprise-grade resume with WorkNovas branding
export function generateWorkNovasBrandedResume(resumeData: WorkNovasResumeTemplate): string {
  const { header, summary, skills, experience, education, certifications } = resumeData;
  
  // Header with WorkNovas branding
  let resumeHTML = `
    <div class="worknovas-resume">
      <header class="resume-header">
        <div class="candidate-info">
          <h1 class="candidate-name">${header.name}</h1>
          <div class="contact-info">
            <span class="email">${header.email}</span>
            ${header.phone ? ` | <span class="phone">${header.phone}</span>` : ''}
            ${header.location ? ` | <span class="location">${header.location}</span>` : ''}
            ${header.linkedin ? ` | <span class="linkedin">${header.linkedin}</span>` : ''}
          </div>
        </div>
        <div class="worknovas-brand">
          <h2>${WORKNOVAS_BRANDING.companyName}</h2>
          <p>${WORKNOVAS_BRANDING.tagline}</p>
        </div>
      </header>

      <main class="resume-body">
        <!-- Professional Summary -->
        <section class="summary-section">
          <h3>PROFESSIONAL SUMMARY</h3>
          <p>${summary}</p>
        </section>

        <!-- Core Skills -->
        <section class="skills-section">
          <h3>CORE SKILLS</h3>
          <div class="skills-list">
            ${skills.map(skill => `<span class="skill">• ${skill}</span>`).join('\n            ')}
          </div>
        </section>

        <!-- Professional Experience -->
        <section class="experience-section">
          <h3>PROFESSIONAL EXPERIENCE</h3>
          ${experience.map(exp => `
            <div class="experience-item">
              <div class="experience-header">
                <h4>${exp.title}</h4>
                <span class="company">${exp.company}</span>
                ${exp.location ? `<span class="location">${exp.location}</span>` : ''}
                <span class="dates">${exp.dates}</span>
              </div>
              <ul class="bullets">
                ${exp.bullets.map(bullet => `<li>${bullet}</li>`).join('\n                ')}
              </ul>
            </div>
          `).join('\n          ')}
        </section>

        <!-- Education -->
        <section class="education-section">
          <h3>EDUCATION</h3>
          ${education.map(edu => `
            <div class="education-item">
              <span class="school">${edu.school}</span>
              ${edu.degree ? `<span class="degree">${edu.degree}</span>` : ''}
              ${edu.year ? `<span class="year">${edu.year}</span>` : ''}
            </div>
          `).join('\n          ')}
        </section>

        ${certifications && certifications.length > 0 ? `
        <!-- Certifications -->
        <section class="certifications-section">
          <h3>CERTIFICATIONS</h3>
          <ul class="certifications-list">
            ${certifications.map(cert => `<li>${cert}</li>`).join('\n            ')}
          </ul>
        </section>
        ` : ''}
      </main>

      <footer class="worknovas-footer">
        <p>${WORKNOVAS_BRANDING.footer}</p>
      </footer>
    </div>
  `;

  return resumeHTML;
}

// CSS for WorkNovas branded resume
export function getWorkNovasResumeCSS(): string {
  return `
    .worknovas-resume {
      font-family: 'Arial', sans-serif;
      max-width: 210mm;
      margin: 0 auto;
      padding: 20mm 18mm;
      background: white;
      color: #333;
      line-height: 1.4;
    }

    .resume-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 20px;
      padding-bottom: 15px;
      border-bottom: 2px solid ${WORKNOVAS_BRANDING.brandColor};
    }

    .candidate-name {
      font-size: 24px;
      font-weight: bold;
      margin: 0 0 8px 0;
      color: #000;
    }

    .contact-info {
      font-size: 11pt;
      color: #555;
    }

    .worknovas-brand {
      text-align: right;
      color: ${WORKNOVAS_BRANDING.brandColor};
    }

    .worknovas-brand h2 {
      font-size: 14px;
      font-weight: bold;
      margin: 0;
    }

    .worknovas-brand p {
      font-size: 10px;
      margin: 2px 0 0 0;
      font-style: italic;
    }

    .resume-body section {
      margin-bottom: 18px;
    }

    .resume-body h3 {
      font-size: 16pt;
      font-weight: bold;
      color: ${WORKNOVAS_BRANDING.brandColor};
      margin: 0 0 8px 0;
      text-transform: uppercase;
      border-bottom: 1px solid #ddd;
      padding-bottom: 2px;
    }

    .summary-section p {
      font-size: 11pt;
      line-height: 1.5;
      margin: 0;
    }

    .skills-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .skill {
      font-size: 11pt;
      color: #333;
    }

    .experience-item {
      margin-bottom: 15px;
    }

    .experience-header {
      margin-bottom: 5px;
    }

    .experience-header h4 {
      font-size: 12pt;
      font-weight: bold;
      margin: 0;
      display: inline;
    }

    .company {
      font-size: 11pt;
      font-weight: bold;
      color: #555;
      margin-left: 8px;
    }

    .dates {
      font-size: 11pt;
      color: #666;
      float: right;
    }

    .bullets {
      list-style: none;
      padding: 0;
      margin: 5px 0 0 0;
    }

    .bullets li {
      font-size: 11pt;
      margin-bottom: 3px;
      position: relative;
      padding-left: 12px;
    }

    .bullets li:before {
      content: "•";
      position: absolute;
      left: 0;
      color: ${WORKNOVAS_BRANDING.brandColor};
    }

    .education-item {
      font-size: 11pt;
      margin-bottom: 5px;
    }

    .school {
      font-weight: bold;
    }

    .degree {
      margin-left: 8px;
      color: #555;
    }

    .year {
      float: right;
      color: #666;
    }

    .certifications-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .certifications-list li {
      font-size: 11pt;
      margin-bottom: 3px;
      position: relative;
      padding-left: 12px;
    }

    .certifications-list li:before {
      content: "•";
      position: absolute;
      left: 0;
      color: ${WORKNOVAS_BRANDING.brandColor};
    }

    .worknovas-footer {
      margin-top: 30px;
      padding-top: 15px;
      border-top: 1px solid #ddd;
      text-align: center;
    }

    .worknovas-footer p {
      font-size: 9pt;
      color: #666;
      margin: 0;
    }

    /* Print/PDF specific styles */
    @media print {
      .worknovas-resume {
        padding: 15mm;
      }
      
      .resume-header {
        break-inside: avoid;
      }
      
      .experience-item {
        break-inside: avoid;
      }
    }
  `;
}

// Generate filename for WorkNovas branded PDF
export function generateWorkNovasFilename(candidateName: string, score: number): string {
  const cleanName = candidateName.replace(/[^a-zA-Z0-9]/g, '_');
  return `${WORKNOVAS_BRANDING.filenamePrefx}_${cleanName}_${score}.pdf`;
}