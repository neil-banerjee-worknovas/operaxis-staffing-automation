import React from 'react';

interface ResumeSection {
  header?: {
    name: string;
    email?: string;
    phone?: string;
    location?: string;
    linkedin?: string;
  };
  summary?: string;
  skills?: string[];
  experience?: Array<{
    company: string;
    title: string;
    dates: string;
    location?: string;
    bullets: string[];
  }>;
  education?: Array<{
    school: string;
    degree: string;
    year?: string;
    location?: string;
  }>;
  certifications?: string[];
}

interface EnhancedContentTemplateProps {
  content: string | ResumeSection;
  className?: string;
}

export function EnhancedContentTemplate({ content, className = "" }: EnhancedContentTemplateProps) {
  // If content is a string, render as plain text (for now)
  if (typeof content === 'string') {
    return (
      <div className={`resume-template ${className}`}>
        <pre className="font-sans whitespace-pre-wrap text-sm leading-relaxed">
          {content}
        </pre>
      </div>
    );
  }

  // Structured resume content
  const resume = content as ResumeSection;

  return (
    <div className={`resume-template font-sans text-gray-900 ${className}`}>
      {/* Header */}
      {resume.header && (
        <header className="text-center mb-6 pb-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold mb-2">{resume.header.name}</h1>
          <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-600">
            {resume.header.email && <span>{resume.header.email}</span>}
            {resume.header.phone && <span>{resume.header.phone}</span>}
            {resume.header.location && <span>{resume.header.location}</span>}
            {resume.header.linkedin && (
              <span className="text-blue-600">{resume.header.linkedin}</span>
            )}
          </div>
        </header>
      )}

      {/* Professional Summary */}
      {resume.summary && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-2 text-gray-800 border-b border-gray-300 pb-1">
            PROFESSIONAL SUMMARY
          </h2>
          <p className="text-sm leading-relaxed">{resume.summary}</p>
        </section>
      )}

      {/* Core Skills */}
      {resume.skills && resume.skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-2 text-gray-800 border-b border-gray-300 pb-1">
            CORE SKILLS
          </h2>
          <div className="flex flex-wrap gap-1">
            {resume.skills.map((skill, index) => (
              <span key={index} className="text-sm">
                {skill}
                {index < resume.skills!.length - 1 && <span className="ml-1">•</span>}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {resume.experience && resume.experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-3 text-gray-800 border-b border-gray-300 pb-1">
            PROFESSIONAL EXPERIENCE
          </h2>
          {resume.experience.map((job, index) => (
            <div key={index} className="mb-4 last:mb-0">
              <div className="flex justify-between items-start mb-1">
                <div>
                  <h3 className="font-bold text-base">{job.title}</h3>
                  <h4 className="font-semibold text-gray-700">{job.company}</h4>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <div>{job.dates}</div>
                  {job.location && <div>{job.location}</div>}
                </div>
              </div>
              <ul className="list-disc list-inside ml-2 space-y-1">
                {job.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="text-sm leading-relaxed">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {resume.education && resume.education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-bold mb-2 text-gray-800 border-b border-gray-300 pb-1">
            EDUCATION
          </h2>
          {resume.education.map((edu, index) => (
            <div key={index} className="flex justify-between items-center mb-2 last:mb-0">
              <div>
                <h3 className="font-semibold">{edu.degree}</h3>
                <h4 className="text-gray-700">{edu.school}</h4>
              </div>
              <div className="text-right text-sm text-gray-600">
                {edu.year && <div>{edu.year}</div>}
                {edu.location && <div>{edu.location}</div>}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Certifications */}
      {resume.certifications && resume.certifications.length > 0 && (
        <section>
          <h2 className="text-lg font-bold mb-2 text-gray-800 border-b border-gray-300 pb-1">
            CERTIFICATIONS
          </h2>
          <ul className="space-y-1">
            {resume.certifications.map((cert, index) => (
              <li key={index} className="text-sm">• {cert}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}