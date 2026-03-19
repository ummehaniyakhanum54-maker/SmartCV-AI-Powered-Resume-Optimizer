import React from 'react';
import { ResumeData } from '../types';
import { Mail, Phone, MapPin, Linkedin, Globe } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
}

export default function ResumePreview({ data }: ResumePreviewProps) {
  const { personal, experience, projects, education, skills, languages } = data;

  return (
    <div className="bg-white shadow-2xl shadow-indigo-900/10 w-full max-w-[210mm] min-h-[297mm] mx-auto print:shadow-none text-slate-900 font-sans flex flex-col overflow-hidden">
      
      {/* Header - Dark Theme */}
      <header className="bg-slate-900 text-white p-10 pb-8 relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 print:h-2"></div>
        <h1 className="text-5xl font-display font-bold uppercase tracking-widest mb-2">
          {personal.fullName || 'YOUR NAME'}
        </h1>
        <h2 className="text-xl font-display text-indigo-400 tracking-widest uppercase mb-6">
          {personal.jobTitle || 'PROFESSIONAL TITLE'}
        </h2>
        
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
          {personal.email && (
            <div className="flex items-center gap-1.5">
              <Mail className="w-4 h-4 text-indigo-400" />
              <span>{personal.email}</span>
            </div>
          )}
          {personal.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-indigo-400" />
              <span>{personal.phone}</span>
            </div>
          )}
          {personal.location && (
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-indigo-400" />
              <span>{personal.location}</span>
            </div>
          )}
          {personal.linkedin && (
            <div className="flex items-center gap-1.5">
              <Linkedin className="w-4 h-4 text-indigo-400" />
              <span>{personal.linkedin}</span>
            </div>
          )}
          {personal.portfolio && (
            <div className="flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-indigo-400" />
              <span>{personal.portfolio}</span>
            </div>
          )}
        </div>
      </header>

      {/* Body - 2 Columns */}
      <div className="flex flex-1 flex-row">
        
        {/* Left Column - 1/3 */}
        <div className="w-1/3 bg-slate-50 p-8 border-r border-slate-200">
          
          {/* Education */}
          {education.length > 0 && (
            <section className="mb-8">
              <h3 className="text-lg font-display font-bold text-slate-800 uppercase tracking-wider mb-4 border-b-2 border-indigo-200 pb-1">Education</h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h4 className="font-semibold text-slate-800 text-sm">{edu.degree}</h4>
                    <p className="text-indigo-600 text-sm font-medium">{edu.school}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section className="mb-8">
              <h3 className="text-lg font-display font-bold text-slate-800 uppercase tracking-wider mb-4 border-b-2 border-indigo-200 pb-1">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <span key={index} className="bg-white border border-slate-200 text-slate-700 px-2.5 py-1 rounded text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section className="mb-8">
              <h3 className="text-lg font-display font-bold text-slate-800 uppercase tracking-wider mb-4 border-b-2 border-indigo-200 pb-1">Languages</h3>
              <div className="space-y-2">
                {languages.map((lang) => (
                  <div key={lang.id} className="flex justify-between items-center">
                    <span className="text-sm font-medium text-slate-800">{lang.name}</span>
                    <span className="text-xs text-slate-500">{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Column - 2/3 */}
        <div className="w-2/3 p-8">
          
          {/* Summary */}
          {personal.summary && (
            <section className="mb-8">
              <h3 className="text-lg font-display font-bold text-slate-800 uppercase tracking-wider mb-4 border-b-2 border-indigo-200 pb-1">Profile</h3>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                {personal.summary}
              </p>
            </section>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <section className="mb-8">
              <h3 className="text-lg font-display font-bold text-slate-800 uppercase tracking-wider mb-4 border-b-2 border-indigo-200 pb-1">Experience</h3>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp.id} className="relative pl-4 border-l-2 border-indigo-100">
                    <div className="absolute w-2.5 h-2.5 bg-indigo-500 rounded-full -left-[6px] top-1.5 border-2 border-white"></div>
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <h4 className="font-bold text-slate-800 text-base">{exp.role}</h4>
                        <p className="text-indigo-600 text-sm font-medium">{exp.company}</p>
                      </div>
                      <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded">
                        {exp.startDate} - {exp.endDate}
                      </span>
                    </div>
                    <div className="text-sm text-slate-600 mt-2 whitespace-pre-wrap leading-relaxed">
                      {exp.description.split('\n').map((line, i) => (
                        <p key={i} className={line.trim().startsWith('•') ? 'pl-4 relative before:content-[""] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-slate-400 before:rounded-full mb-1' : 'mb-1'}>
                          {line.replace(/^•\s*/, '')}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <h3 className="text-lg font-display font-bold text-slate-800 uppercase tracking-wider mb-4 border-b-2 border-indigo-200 pb-1">Projects</h3>
              <div className="space-y-6">
                {projects.map((proj) => (
                  <div key={proj.id} className="relative pl-4 border-l-2 border-indigo-100">
                    <div className="absolute w-2.5 h-2.5 bg-indigo-500 rounded-full -left-[6px] top-1.5 border-2 border-white"></div>
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-bold text-slate-800 text-base">{proj.name}</h4>
                      {proj.link && (
                        <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-indigo-600 hover:underline">
                          View Project
                        </a>
                      )}
                    </div>
                    <div className="text-sm text-slate-600 mt-2 whitespace-pre-wrap leading-relaxed">
                      {proj.description.split('\n').map((line, i) => (
                        <p key={i} className={line.trim().startsWith('•') ? 'pl-4 relative before:content-[""] before:absolute before:left-0 before:top-2 before:w-1.5 before:h-1.5 before:bg-slate-400 before:rounded-full mb-1' : 'mb-1'}>
                          {line.replace(/^•\s*/, '')}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </div>
    </div>
  );
}
