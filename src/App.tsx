import React, { useState, useEffect } from 'react';
import { ResumeData } from './types';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import Login from './components/Login';
import { ResumeAnalyzer } from './components/ResumeAnalyzer';
import { Download, FileText, Sparkles, Target } from 'lucide-react';

const initialData: ResumeData = {
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
    summary: '',
  },
  experience: [],
  projects: [],
  education: [],
  skills: [],
  languages: [],
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'edit' | 'analyze'>('edit');
  const [data, setData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('resume-data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...initialData,
          ...parsed,
          projects: parsed.projects || [],
          languages: parsed.languages || [],
        };
      } catch (e) {
        return initialData;
      }
    }
    return initialData;
  });

  useEffect(() => {
    localStorage.setItem('resume-data', JSON.stringify(data));
  }, [data]);

  const handlePrint = () => {
    window.print();
  };

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-purple-100 flex flex-col font-sans print:bg-white">
      {/* Header */}
      <header className="bg-white/70 backdrop-blur-md border-b border-white/50 px-6 py-4 flex items-center justify-between sticky top-0 z-10 print:hidden shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2.5 rounded-xl shadow-lg shadow-indigo-200">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-2xl font-display font-bold text-slate-800 tracking-tight">Smart Resume</h1>
        </div>
        
        <div className="flex items-center gap-2 bg-white/50 p-1 rounded-xl border border-white/60 shadow-sm">
          <button
            onClick={() => setActiveTab('edit')}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              activeTab === 'edit' 
                ? 'bg-white text-indigo-700 shadow-sm border border-indigo-100' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <FileText size={18} />
            Edit Resume
          </button>
          <button
            onClick={() => setActiveTab('analyze')}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              activeTab === 'analyze' 
                ? 'bg-white text-indigo-700 shadow-sm border border-indigo-100' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Target size={18} />
            Analyze & Score
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setData(initialData)}
            className="text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors px-3 py-2 rounded-lg hover:bg-slate-100/50"
          >
            Clear All
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden print:overflow-visible">
        
        {/* Left Panel: Form or Analyzer */}
        <div className="w-full lg:w-1/2 p-6 overflow-y-auto print:hidden">
          <div className="max-w-3xl mx-auto">
            {activeTab === 'edit' ? (
              <>
                <div className="mb-8">
                  <h2 className="text-3xl font-display font-bold text-slate-800 flex items-center gap-2">
                    <FileText className="w-7 h-7 text-indigo-600" />
                    Edit Details
                  </h2>
                  <p className="text-slate-500 mt-2 text-sm">Fill in your details and let AI enhance your content for maximum impact.</p>
                </div>
                <ResumeForm data={data} onChange={setData} />
              </>
            ) : (
              <ResumeAnalyzer resumeData={data} />
            )}
          </div>
        </div>

        {/* Right Panel: Preview */}
        <div className="w-full lg:w-1/2 p-8 overflow-y-auto print:p-0 print:w-full print:bg-white print:overflow-visible flex justify-center">
          <div className="w-full max-w-[210mm] sticky top-8 print:static print:m-0">
            <div className="mb-4 flex justify-between items-center print:hidden">
              <h2 className="text-lg font-display font-semibold text-slate-700">Live Preview</h2>
              <span className="text-xs font-medium bg-white/80 backdrop-blur-sm border border-indigo-100 text-indigo-700 px-3 py-1.5 rounded-full shadow-sm">A4 Format</span>
            </div>
            <ResumePreview data={data} />
          </div>
        </div>

      </main>
    </div>
  );
}
