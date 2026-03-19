import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ResumeData, Experience, Education, Project, Language } from '../types';
import { enhanceSummary, enhanceExperience, enhanceProject, suggestSkills } from '../services/aiService';
import { Sparkles, Plus, Trash2, Loader2 } from 'lucide-react';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export default function ResumeForm({ data, onChange }: ResumeFormProps) {
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [loadingExpId, setLoadingExpId] = useState<string | null>(null);
  const [loadingProjId, setLoadingProjId] = useState<string | null>(null);
  const [loadingSkills, setLoadingSkills] = useState(false);

  const updatePersonal = (field: keyof ResumeData['personal'], value: string) => {
    onChange({
      ...data,
      personal: { ...data.personal, [field]: value },
    });
  };

  const handleEnhanceSummary = async () => {
    if (!data.personal.summary || !data.personal.jobTitle) return;
    setLoadingSummary(true);
    const improved = await enhanceSummary(data.personal.summary, data.personal.jobTitle);
    updatePersonal('summary', improved);
    setLoadingSummary(false);
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    onChange({
      ...data,
      experience: data.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    });
  };

  const addExperience = () => {
    onChange({
      ...data,
      experience: [
        ...data.experience,
        { id: uuidv4(), company: '', role: '', startDate: '', endDate: '', description: '' },
      ],
    });
  };

  const removeExperience = (id: string) => {
    onChange({
      ...data,
      experience: data.experience.filter((exp) => exp.id !== id),
    });
  };

  const handleEnhanceExperience = async (id: string, description: string, role: string) => {
    if (!description || !role) return;
    setLoadingExpId(id);
    const improved = await enhanceExperience(description, role);
    updateExperience(id, 'description', improved);
    setLoadingExpId(null);
  };

  const updateProject = (id: string, field: keyof Project, value: string) => {
    onChange({
      ...data,
      projects: data.projects.map((proj) =>
        proj.id === id ? { ...proj, [field]: value } : proj
      ),
    });
  };

  const addProject = () => {
    onChange({
      ...data,
      projects: [
        ...data.projects,
        { id: uuidv4(), name: '', description: '', link: '' },
      ],
    });
  };

  const removeProject = (id: string) => {
    onChange({
      ...data,
      projects: data.projects.filter((proj) => proj.id !== id),
    });
  };

  const handleEnhanceProject = async (id: string, description: string, name: string) => {
    if (!description || !name) return;
    setLoadingProjId(id);
    const improved = await enhanceProject(description, name);
    updateProject(id, 'description', improved);
    setLoadingProjId(null);
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    onChange({
      ...data,
      education: data.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    });
  };

  const addEducation = () => {
    onChange({
      ...data,
      education: [
        ...data.education,
        { id: uuidv4(), school: '', degree: '', startDate: '', endDate: '' },
      ],
    });
  };

  const removeEducation = (id: string) => {
    onChange({
      ...data,
      education: data.education.filter((edu) => edu.id !== id),
    });
  };

  const updateLanguage = (id: string, field: keyof Language, value: string) => {
    onChange({
      ...data,
      languages: data.languages.map((lang) =>
        lang.id === id ? { ...lang, [field]: value } : lang
      ),
    });
  };

  const addLanguage = () => {
    onChange({
      ...data,
      languages: [
        ...data.languages,
        { id: uuidv4(), name: '', proficiency: '' },
      ],
    });
  };

  const removeLanguage = (id: string) => {
    onChange({
      ...data,
      languages: data.languages.filter((lang) => lang.id !== id),
    });
  };

  const updateSkills = (value: string) => {
    onChange({
      ...data,
      skills: value.split(',').map((s) => s.trim()).filter(Boolean),
    });
  };

  const handleSuggestSkills = async () => {
    if (!data.personal.jobTitle) return;
    setLoadingSkills(true);
    const expText = data.experience.map(e => `${e.role} at ${e.company}: ${e.description}`).join('\n');
    const suggested = await suggestSkills(data.personal.jobTitle, expText);
    if (suggested.length > 0) {
      const newSkills = Array.from(new Set([...data.skills, ...suggested]));
      onChange({ ...data, skills: newSkills });
    }
    setLoadingSkills(false);
  };

  return (
    <div className="space-y-8 p-8 bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl shadow-indigo-100/50 border border-white print:hidden">
      
      {/* Personal Details */}
      <section className="space-y-5">
        <h2 className="text-xl font-display font-semibold text-slate-800 border-b border-slate-200/60 pb-3">Personal Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
            <input type="text" value={data.personal.fullName} onChange={(e) => updatePersonal('fullName', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Title</label>
            <input type="text" value={data.personal.jobTitle} onChange={(e) => updatePersonal('jobTitle', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" placeholder="Software Engineer" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
            <input type="email" value={data.personal.email} onChange={(e) => updatePersonal('email', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" placeholder="john@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone</label>
            <input type="tel" value={data.personal.phone} onChange={(e) => updatePersonal('phone', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" placeholder="+1 234 567 890" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Location</label>
            <input type="text" value={data.personal.location} onChange={(e) => updatePersonal('location', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" placeholder="New York, NY" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">LinkedIn</label>
            <input type="text" value={data.personal.linkedin} onChange={(e) => updatePersonal('linkedin', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all" placeholder="linkedin.com/in/johndoe" />
          </div>
        </div>
        
        <div className="pt-2">
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-slate-700">Professional Summary</label>
            <button 
              onClick={handleEnhanceSummary}
              disabled={loadingSummary || !data.personal.summary || !data.personal.jobTitle}
              className="flex items-center text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-800 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {loadingSummary ? <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin text-indigo-600" /> : <Sparkles className="w-3.5 h-3.5 mr-1 text-indigo-600" />}
              AI Enhance
            </button>
          </div>
          <textarea 
            value={data.personal.summary} 
            onChange={(e) => updatePersonal('summary', e.target.value)} 
            rows={4}
            className="w-full p-3.5 bg-white/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 outline-none transition-all resize-none" 
            placeholder="Brief overview of your professional background and goals..."
          />
        </div>
      </section>

      {/* Experience */}
      <section className="space-y-5">
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <h2 className="text-xl font-display font-semibold text-slate-800">Experience</h2>
          <button onClick={addExperience} className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100">
            <Plus className="w-4 h-4 mr-1" /> Add Role
          </button>
        </div>
        
        {data.experience.map((exp, index) => (
          <div key={exp.id} className="p-5 border border-slate-200/60 rounded-xl bg-white/40 space-y-4 relative group hover:shadow-md transition-all">
            <button 
              onClick={() => removeExperience(exp.id)}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1.5 rounded-md shadow-sm border border-slate-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Company</label>
                <input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="Tech Corp Inc." />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Role</label>
                <input type="text" value={exp.role} onChange={(e) => updateExperience(exp.id, 'role', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="Senior Developer" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Start Date</label>
                <input type="text" value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="Jan 2020" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">End Date</label>
                <input type="text" value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="Present" />
              </div>
            </div>
            
            <div className="pt-2">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-medium text-slate-600">Description / Achievements</label>
                <button 
                  onClick={() => handleEnhanceExperience(exp.id, exp.description, exp.role)}
                  disabled={loadingExpId === exp.id || !exp.description || !exp.role}
                  className="flex items-center text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-800 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {loadingExpId === exp.id ? <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin text-indigo-600" /> : <Sparkles className="w-3.5 h-3.5 mr-1 text-indigo-600" />}
                  AI Enhance
                </button>
              </div>
              <textarea 
                value={exp.description} 
                onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} 
                rows={4}
                className="w-full p-3.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm resize-none transition-all" 
                placeholder="Describe your responsibilities and achievements..."
              />
            </div>
          </div>
        ))}
        {data.experience.length === 0 && (
          <p className="text-sm text-slate-500 italic text-center py-4">No experience added yet.</p>
        )}
      </section>

      {/* Projects */}
      <section className="space-y-5">
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <h2 className="text-xl font-display font-semibold text-slate-800">Projects</h2>
          <button onClick={addProject} className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100">
            <Plus className="w-4 h-4 mr-1" /> Add Project
          </button>
        </div>
        
        {data.projects.map((proj) => (
          <div key={proj.id} className="p-5 border border-slate-200/60 rounded-xl bg-white/40 space-y-4 relative group hover:shadow-md transition-all">
            <button 
              onClick={() => removeProject(proj.id)}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1.5 rounded-md shadow-sm border border-slate-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Project Name</label>
                <input type="text" value={proj.name} onChange={(e) => updateProject(proj.id, 'name', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="E-commerce Platform" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Link (Optional)</label>
                <input type="text" value={proj.link} onChange={(e) => updateProject(proj.id, 'link', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="github.com/..." />
              </div>
            </div>
            
            <div className="pt-2">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-medium text-slate-600">Description</label>
                <button 
                  onClick={() => handleEnhanceProject(proj.id, proj.description, proj.name)}
                  disabled={loadingProjId === proj.id || !proj.description || !proj.name}
                  className="flex items-center text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-800 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {loadingProjId === proj.id ? <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin text-indigo-600" /> : <Sparkles className="w-3.5 h-3.5 mr-1 text-indigo-600" />}
                  AI Enhance
                </button>
              </div>
              <textarea 
                value={proj.description} 
                onChange={(e) => updateProject(proj.id, 'description', e.target.value)} 
                rows={3}
                className="w-full p-3.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm resize-none transition-all" 
                placeholder="Describe the project, technologies used, and your role..."
              />
            </div>
          </div>
        ))}
        {data.projects.length === 0 && (
          <p className="text-sm text-slate-500 italic text-center py-4">No projects added yet.</p>
        )}
      </section>

      {/* Education */}
      <section className="space-y-5">
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <h2 className="text-xl font-display font-semibold text-slate-800">Education</h2>
          <button onClick={addEducation} className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100">
            <Plus className="w-4 h-4 mr-1" /> Add Education
          </button>
        </div>
        
        {data.education.map((edu) => (
          <div key={edu.id} className="p-5 border border-slate-200/60 rounded-xl bg-white/40 space-y-4 relative group hover:shadow-md transition-all">
            <button 
              onClick={() => removeEducation(edu.id)}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1.5 rounded-md shadow-sm border border-slate-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">School / University</label>
                <input type="text" value={edu.school} onChange={(e) => updateEducation(edu.id, 'school', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="University of Technology" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Degree / Field of Study</label>
                <input type="text" value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="B.S. Computer Science" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Start Date</label>
                <input type="text" value={edu.startDate} onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="Sep 2016" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">End Date</label>
                <input type="text" value={edu.endDate} onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="May 2020" />
              </div>
            </div>
          </div>
        ))}
        {data.education.length === 0 && (
          <p className="text-sm text-slate-500 italic text-center py-4">No education added yet.</p>
        )}
      </section>

      {/* Languages */}
      <section className="space-y-5">
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <h2 className="text-xl font-display font-semibold text-slate-800">Languages</h2>
          <button onClick={addLanguage} className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100">
            <Plus className="w-4 h-4 mr-1" /> Add Language
          </button>
        </div>
        
        {data.languages.map((lang) => (
          <div key={lang.id} className="p-5 border border-slate-200/60 rounded-xl bg-white/40 space-y-4 relative group hover:shadow-md transition-all">
            <button 
              onClick={() => removeLanguage(lang.id)}
              className="absolute top-4 right-4 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity bg-white p-1.5 rounded-md shadow-sm border border-slate-100"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Language</label>
                <input type="text" value={lang.name} onChange={(e) => updateLanguage(lang.id, 'name', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="English" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1.5">Proficiency</label>
                <input type="text" value={lang.proficiency} onChange={(e) => updateLanguage(lang.id, 'proficiency', e.target.value)} className="w-full p-2.5 bg-white/50 border border-slate-200 rounded-lg focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none text-sm transition-all" placeholder="Native / Fluent" />
              </div>
            </div>
          </div>
        ))}
        {data.languages.length === 0 && (
          <p className="text-sm text-slate-500 italic text-center py-4">No languages added yet.</p>
        )}
      </section>

      {/* Skills */}
      <section className="space-y-5">
        <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
          <h2 className="text-xl font-display font-semibold text-slate-800">Skills</h2>
          <button 
            onClick={handleSuggestSkills}
            disabled={loadingSkills || !data.personal.jobTitle}
            className="flex items-center text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-800 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {loadingSkills ? <Loader2 className="w-4 h-4 mr-1 animate-spin text-indigo-600" /> : <Sparkles className="w-4 h-4 mr-1 text-indigo-600" />}
            AI Suggest Skills
          </button>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Comma-separated skills</label>
          <input 
            type="text" 
            value={data.skills.join(', ')} 
            onChange={(e) => updateSkills(e.target.value)} 
            className="w-full p-3.5 bg-white/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-indigo-500/30 outline-none transition-all" 
            placeholder="React, TypeScript, Node.js, Project Management..." 
          />
        </div>
        {data.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {data.skills.map((skill, i) => (
              <span key={i} className="px-3.5 py-1.5 bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 text-sm font-medium rounded-lg border border-indigo-100/50 shadow-sm">
                {skill}
              </span>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
