import React, { useState } from 'react';
import EmptyState from '../components/EmptyState';

export default function SubmitImpactStoryScreen() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [title, setTitle] = useState('');
  const [sector, setSector] = useState('');
  const [story, setStory] = useState('');
  const [consent, setConsent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] p-4 md:p-8 flex items-center justify-center animate-in fade-in duration-300">
        <EmptyState 
          icon="check_circle"
          title="Story Submitted for Review"
          message="Thank you for sharing your impact. Our team will review your story to verify its alignment with LPDP values before publishing it to the Public Value Dashboard."
          suggestions={[]}
          primaryAction={{ label: 'Back to Dashboard', onClick: () => setIsSubmitted(false) }}
          note="You will be notified once your story is live."
        />
      </div>
    );
  }

  return (
    <div className="w-full bg-background dark:bg-[#0F172A] min-h-[calc(100vh-64px)] p-4 md:p-8 animate-in fade-in duration-300">
      <div className="max-w-[700px] mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white">Submit Impact Story</h1>
          <p className="text-on-surface-variant dark:text-gray-400 mt-2">Share your journey, community projects, or innovations. Your story inspires others and demonstrates the public value of the LPDP scholarship.</p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-surface dark:bg-[#1E293B] border border-outline-variant dark:border-gray-700 p-6 rounded-2xl shadow-sm space-y-5">
            
            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-white mb-1.5">Story Title</label>
              <input 
                required
                type="text" 
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g., Empowering Rural Health in East Nusa Tenggara"
                className="w-full bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl px-4 py-2 text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-white mb-1.5">Sector</label>
              <select 
                required
                value={sector}
                onChange={e => setSector(e.target.value)}
                className="w-full bg-surface-container dark:bg-gray-800 border border-outline-variant dark:border-gray-700 rounded-xl px-4 py-2 text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition"
              >
                <option value="" disabled>Select sector...</option>
                <option value="education">Education</option>
                <option value="health">Health</option>
                <option value="technology">Technology & Innovation</option>
                <option value="public_policy">Public Policy</option>
                <option value="environment">Environment & Energy</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-white mb-1.5">Impact Story</label>
              <p className="text-xs text-on-surface-variant dark:text-gray-400 mb-2">Describe the problem, your actions, and the measurable impact.</p>
              
              {/* Rich Text Toolbar Mock */}
              <div className="border border-outline-variant border-b-0 dark:border-gray-700 rounded-t-xl bg-surface-container-low dark:bg-gray-800 px-3 py-2 flex gap-2 overflow-x-auto">
                <button type="button" className="p-1 hover:bg-surface-variant dark:hover:bg-gray-700 rounded"><span className="material-symbols-outlined text-[18px]">format_bold</span></button>
                <button type="button" className="p-1 hover:bg-surface-variant dark:hover:bg-gray-700 rounded"><span className="material-symbols-outlined text-[18px]">format_italic</span></button>
                <button type="button" className="p-1 hover:bg-surface-variant dark:hover:bg-gray-700 rounded"><span className="material-symbols-outlined text-[18px]">format_list_bulleted</span></button>
                <button type="button" className="p-1 hover:bg-surface-variant dark:hover:bg-gray-700 rounded"><span className="material-symbols-outlined text-[18px]">link</span></button>
              </div>
              <textarea 
                required
                value={story}
                onChange={e => setStory(e.target.value)}
                placeholder="Write your story here..."
                rows={8}
                className="w-full bg-surface-container dark:bg-gray-900 border border-outline-variant dark:border-gray-700 rounded-b-xl px-4 py-3 text-sm text-on-surface dark:text-white focus:outline-none focus:ring-2 focus:ring-primary transition resize-y"
              ></textarea>
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-white mb-1.5">Upload Photos</label>
              <div 
                className="border-2 border-dashed border-outline-variant dark:border-gray-600 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-surface-container-low dark:hover:bg-gray-800 transition group relative"
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.files) {
                    const dt = new DataTransfer();
                    for(let i=0; i<e.dataTransfer.files.length; i++) {
                      dt.items.add(e.dataTransfer.files[i]);
                    }
                    const input = document.getElementById('file-upload') as HTMLInputElement;
                    if(input) {
                        input.files = dt.files;
                        const event = new Event('change', { bubbles: true });
                        input.dispatchEvent(event);
                    }
                  }
                }}
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <input id="file-upload" type="file" className="hidden" multiple accept="image/*" onChange={(e) => {
                  const label = document.getElementById('file-upload-label');
                  if (label && e.target.files && e.target.files.length > 0) {
                     label.innerText = `${e.target.files.length} file(s) selected`;
                  }
                }}/>
                <span className="material-symbols-outlined text-4xl text-on-surface-variant dark:text-gray-500 mb-2 group-hover:text-primary dark:group-hover:text-blue-400 transition-colors">cloud_upload</span>
                <p id="file-upload-label" className="text-sm font-bold text-on-surface dark:text-white mb-1">Click to upload or drag & drop</p>
                <p className="text-xs text-on-surface-variant dark:text-gray-400">SVG, PNG, JPG or GIF (max. 5MB)</p>
              </div>
            </div>

            <div className="pt-4 border-t border-outline-variant dark:border-gray-700">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="flex items-center h-5 mt-0.5">
                  <input 
                    required
                    type="checkbox" 
                    checked={consent}
                    onChange={e => setConsent(e.target.checked)}
                    className="w-4 h-4 border-outline-variant text-primary focus:ring-primary rounded"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-on-surface dark:text-white group-hover:text-primary transition-colors">Publish to Public Value Dashboard</span>
                  <span className="text-xs text-on-surface-variant dark:text-gray-400">I consent to sharing this story publicly block to inspire others and remain transparent about my LPDP scholarship contribution.</span>
                </div>
              </label>
            </div>

          </div>

          <div className="flex gap-4 pt-4">
             <button type="button" className="px-6 py-2.5 rounded-xl font-bold bg-surface dark:bg-gray-800 text-on-surface dark:text-white border border-outline-variant dark:border-gray-700 hover:bg-surface-variant dark:hover:bg-gray-700 transition">
                Save as Draft
             </button>
             <button type="submit" className="flex-1 py-2.5 rounded-xl font-bold bg-primary dark:bg-blue-600 text-white hover:opacity-90 transition shadow-sm flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-[18px]">send</span> Submit for Review
             </button>
          </div>
        </form>

      </div>
    </div>
  );
}
