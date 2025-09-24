import puppeteer from 'puppeteer';
import { ResumeData } from './resumeEnhancer.js';

// Generate HTML template for WorkNovas-styled resume
function generateResumeHTML(data: ResumeData): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.header.name} - Enhanced Resume</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            font-size: 11pt;
            line-height: 1.35;
            color: #111827;
            background: white;
            -webkit-font-smoothing: antialiased;
        }
        
        .page {
            width: 210mm;
            min-height: 297mm;
            padding: 20mm 18mm;
            margin: 0 auto;
            background: white;
            box-shadow: 0 0 10mm rgba(0,0,0,0.1);
        }
        
        .header {
            text-align: center;
            margin-bottom: 24px;
            padding-bottom: 12px;
            border-bottom: 1px solid #E5E7EB;
        }
        
        .name {
            font-size: 18pt;
            font-weight: 700;
            color: #1F2937;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
        }
        
        .contact {
            font-size: 10pt;
            color: #6B7280;
            display: flex;
            justify-content: center;
            gap: 16px;
            flex-wrap: wrap;
        }
        
        .section {
            margin-bottom: 20px;
        }
        
        .section-title {
            font-size: 12pt;
            font-weight: 600;
            color: #2563EB;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
            padding-bottom: 4px;
            border-bottom: 1px solid #E5E7EB;
        }
        
        .summary {
            font-size: 11pt;
            line-height: 1.4;
            color: #374151;
            margin-bottom: 4px;
        }
        
        .skills {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }
        
        .skill {
            background: #F3F4F6;
            color: #374151;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 10pt;
            font-weight: 500;
        }
        
        .experience-item, .education-item {
            margin-bottom: 16px;
        }
        
        .role-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
            margin-bottom: 6px;
        }
        
        .role-title {
            font-size: 11.5pt;
            font-weight: 600;
            color: #1F2937;
        }
        
        .company {
            font-size: 11pt;
            font-weight: 500;
            color: #4B5563;
        }
        
        .dates {
            font-size: 10pt;
            color: #6B7280;
            font-weight: 500;
        }
        
        .bullets {
            list-style: none;
            margin-left: 0;
        }
        
        .bullet {
            position: relative;
            margin-bottom: 4px;
            padding-left: 12px;
            font-size: 11pt;
            line-height: 1.35;
            color: #374151;
        }
        
        .bullet::before {
            content: "•";
            position: absolute;
            left: 0;
            color: #2563EB;
            font-weight: bold;
        }
        
        .education-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
        }
        
        .school {
            font-weight: 600;
            color: #1F2937;
        }
        
        .degree {
            font-size: 10.5pt;
            color: #4B5563;
        }
        
        .certifications {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }
        
        .certification {
            background: #EEF2FF;
            color: #3730A3;
            padding: 6px 10px;
            border-radius: 6px;
            font-size: 10pt;
            font-weight: 500;
        }
        
        @media print {
            body { 
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
            }
            .page {
                box-shadow: none;
                margin: 0;
            }
        }
    </style>
</head>
<body>
    <div class="page">
        <!-- Header -->
        <div class="header">
            <div class="name">${data.header.name}</div>
            <div class="contact">
                ${data.header.email ? `<span>${data.header.email}</span>` : ''}
                ${data.header.phone ? `<span>${data.header.phone}</span>` : ''}
                ${data.header.location ? `<span>${data.header.location}</span>` : ''}
                ${data.header.linkedin ? `<span>${data.header.linkedin}</span>` : ''}
            </div>
        </div>
        
        <!-- Summary -->
        <div class="section">
            <div class="section-title">Professional Summary</div>
            <div class="summary">${data.summary}</div>
        </div>
        
        <!-- Skills -->
        <div class="section">
            <div class="section-title">Core Skills</div>
            <div class="skills">
                ${data.skills.map(skill => `<span class="skill">${skill}</span>`).join('')}
            </div>
        </div>
        
        <!-- Experience -->
        <div class="section">
            <div class="section-title">Professional Experience</div>
            ${data.experience.map(exp => `
                <div class="experience-item">
                    <div class="role-header">
                        <div>
                            <div class="role-title">${exp.title}</div>
                            <div class="company">${exp.company}${exp.location ? `, ${exp.location}` : ''}</div>
                        </div>
                        <div class="dates">${exp.dates}</div>
                    </div>
                    <ul class="bullets">
                        ${exp.bullets.map(bullet => `<li class="bullet">${bullet}</li>`).join('')}
                    </ul>
                </div>
            `).join('')}
        </div>
        
        <!-- Education -->
        ${data.education.length > 0 ? `
        <div class="section">
            <div class="section-title">Education</div>
            ${data.education.map(edu => `
                <div class="education-item">
                    <div class="education-header">
                        <span class="school">${edu.school}</span>
                        ${edu.year ? `<span class="dates">${edu.year}</span>` : ''}
                    </div>
                    ${edu.degree ? `<div class="degree">${edu.degree}</div>` : ''}
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        <!-- Certifications -->
        ${data.certifications && data.certifications.length > 0 ? `
        <div class="section">
            <div class="section-title">Certifications</div>
            <div class="certifications">
                ${data.certifications.map(cert => `<span class="certification">${cert}</span>`).join('')}
            </div>
        </div>
        ` : ''}
    </div>
</body>
</html>`;
}

export async function generateResumePDF(data: ResumeData): Promise<Buffer> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    const html = generateResumeHTML(data);
    
    await page.setContent(html, { 
      waitUntil: 'networkidle0' 
    });

    // Generate PDF with proper A4 formatting
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0',
        right: '0', 
        bottom: '0',
        left: '0'
      }
    });

    return Buffer.from(pdf);
  } finally {
    await browser.close();
  }
}

// Helper to extract last name for filename
export function extractLastName(fullName: string): string {
  const parts = fullName.trim().split(' ');
  return parts.length > 1 ? parts[parts.length - 1] : parts[0];
}