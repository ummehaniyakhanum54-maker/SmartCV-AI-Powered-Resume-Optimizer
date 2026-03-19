import React, { useState } from 'react';
import { ResumeData } from '../types';
import { analyzeResume } from '../services/aiService';
import { FileSearch, Loader2, Target, AlertCircle } from 'lucide-react';
import Markdown from 'react-markdown';

interface ResumeAnalyzerProps {
  resumeData: ResumeData;
}

export function ResumeAnalyzer({ resumeData }: ResumeAnalyzerProps) {
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await analyzeResume(resumeData, jobDescription);
      setAnalysis(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl border border-white/20 p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-indigo-100 rounded-xl text-indigo-600">
          <FileSearch size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">AI Resume Analyzer</h2>
          <p className="text-gray-500">Get an ATS score and expert feedback to improve your resume.</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Job Description (Optional)
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here to get tailored feedback and a match score..."
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all h-32 resize-none bg-white/50"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !resumeData.personal.fullName}
          className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white rounded-xl font-medium transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Analyzing Resume...
            </>
          ) : (
            <>
              <Target size={20} />
              Analyze My Resume
            </>
          )}
        </button>

        {error && (
          <div className="p-4 bg-red-50 text-red-700 rounded-xl flex items-start gap-3 border border-red-100">
            <AlertCircle className="shrink-0 mt-0.5" size={20} />
            <p>{error}</p>
          </div>
        )}

        {analysis && (
          <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Analysis Results</h3>
            <div className="prose prose-indigo max-w-none">
              <div className="markdown-body bg-white/50 p-6 rounded-xl border border-gray-100">
                <Markdown>{analysis}</Markdown>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
