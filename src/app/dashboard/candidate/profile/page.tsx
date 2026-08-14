'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { ParsedResumeData } from '@/types';

export default function CandidateProfilePage() {
  const [isUploading, setIsUploading] = useState(false);
  const [parsedData, setParsedData] = useState<ParsedResumeData | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  
  const [skills, setSkills] = useState<string[]>(['JavaScript', 'React', 'TypeScript']);
  const [newSkill, setNewSkill] = useState('');

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setFileName(file.name);
    setIsUploading(true);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('/api/resumes', {
        method: 'POST',
        body: formData,
      });
      
      const result = await response.json();
      if (result.success && result.data?.parsedData) {
        setParsedData(result.data.parsedData);
        if (result.data.parsedData.skills) {
          setSkills(prev => Array.from(new Set([...prev, ...result.data.parsedData.skills])));
        }
      }
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    maxSize: 10485760 // 10MB
  });

  const handleAddSkill = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newSkill.trim()) {
      e.preventDefault();
      if (!skills.includes(newSkill.trim())) {
        setSkills([...skills, newSkill.trim()]);
      }
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-zinc-100">My Profile</h1>
          <p className="text-zinc-400 mt-1">Manage your professional identity and resume</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-32 bg-zinc-800 rounded-full h-2 overflow-hidden">
            <div className="bg-blue-500 h-full" style={{ width: '65%' }}></div>
          </div>
          <span className="text-zinc-400 text-sm">65% Complete</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Full Name</label>
                <input type="text" defaultValue="John Doe" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:border-zinc-600" />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Email (Read Only)</label>
                <input type="email" defaultValue="john@example.com" readOnly className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-500 cursor-not-allowed outline-none" />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Phone</label>
                <input type="tel" placeholder="+1 (555) 000-0000" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:border-zinc-600" />
              </div>
              <div>
                <label className="block text-sm text-zinc-400 mb-1">Location</label>
                <input type="text" placeholder="City, Country" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:border-zinc-600" />
              </div>
            </div>
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">Skills</h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {skills.map(skill => (
                <span key={skill} className="bg-zinc-800 text-zinc-200 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                  {skill}
                  <button onClick={() => removeSkill(skill)} className="text-zinc-500 hover:text-red-400">&times;</button>
                </span>
              ))}
            </div>
            <input 
              type="text" 
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={handleAddSkill}
              placeholder="Type a skill and press Enter..." 
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:border-zinc-600" 
            />
          </section>

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">Cover Letter</h2>
            <textarea 
              rows={5}
              placeholder="Write a brief cover letter or professional summary..." 
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-100 focus:outline-none focus:border-zinc-600 resize-none" 
            />
          </section>

          <div className="flex justify-end">
            <button className="bg-white text-black font-medium px-6 py-2.5 rounded-lg hover:bg-zinc-200 transition-colors">
              Save Profile
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">Resume Upload</h2>
            
            <div 
              {...getRootProps()} 
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                isDragActive ? 'border-blue-500 bg-blue-500/5' : 'border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800/50'
              }`}
            >
              <input {...getInputProps()} />
              {isUploading ? (
                <div className="text-zinc-400">Uploading & Analyzing...</div>
              ) : (
                <>
                  <div className="text-4xl mb-3">📄</div>
                  <div className="text-zinc-200 font-medium mb-1">
                    {isDragActive ? "Drop resume here" : "Drag & drop or click"}
                  </div>
                  <div className="text-zinc-500 text-sm">PDF or DOCX up to 10MB</div>
                </>
              )}
            </div>

            {fileName && !isUploading && (
              <div className="mt-4 flex items-center justify-between bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                <span className="text-zinc-300 text-sm truncate flex-1">{fileName}</span>
                <button className="text-zinc-500 hover:text-red-400 ml-2" onClick={() => {setFileName(null); setParsedData(null);}}>
                  Remove
                </button>
              </div>
            )}
          </section>

          {parsedData && (
            <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-sm animate-in fade-in slide-in-from-bottom-4">
              <h2 className="text-xl font-semibold text-zinc-100 mb-4 flex justify-between items-center">
                AI Analysis 
                <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded-full">Success</span>
              </h2>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm text-zinc-400 mb-1">Extracted Details</h3>
                  <div className="bg-zinc-900 p-3 rounded-lg border border-zinc-800 text-sm text-zinc-300">
                    <p><span className="text-zinc-500">Name:</span> {parsedData.name || 'Not found'}</p>
                    <p><span className="text-zinc-500">Email:</span> {parsedData.email || 'Not found'}</p>
                    <p><span className="text-zinc-500">Phone:</span> {parsedData.phone || 'Not found'}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm text-zinc-400 mb-1">AI Suggestions</h3>
                  <ul className="text-sm text-zinc-300 space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="text-amber-400 mt-0.5">💡</span>
                      Add more quantifiable metrics to your experience section.
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-400 mt-0.5">✨</span>
                      Strong skill match for Frontend roles.
                    </li>
                  </ul>
                </div>
              </div>
            </section>
          )}

          <section className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-zinc-100 mb-4">Links</h2>
            <div className="space-y-3">
              <div>
                <input type="url" placeholder="LinkedIn URL" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:border-zinc-600 text-sm" />
              </div>
              <div>
                <input type="url" placeholder="GitHub URL" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:border-zinc-600 text-sm" />
              </div>
              <div>
                <input type="url" placeholder="Portfolio URL" className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-zinc-100 focus:outline-none focus:border-zinc-600 text-sm" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
