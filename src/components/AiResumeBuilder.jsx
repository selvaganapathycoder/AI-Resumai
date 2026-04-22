import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  User, 
  Briefcase, 
  GraduationCap, 
  Code2, 
  Download, 
  Loader2, 
  ArrowRight, 
  ArrowLeft,
  Layout,
  CheckCircle2
} from 'lucide-react';

const steps = [
  { id: 'personal', title: 'Personal Info', icon: User },
  { id: 'experience', title: 'Experience', icon: Briefcase },
  { id: 'skills', title: 'Skills & Education', icon: Code2 },
  { id: 'generate', title: 'Review & AI Generate', icon: Sparkles },
];

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

const AiResumeBuilder = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [resumeData, setResumeData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    jobTitle: '',
    experience: '',
    skills: '',
    education: '',
  });
  const [generatedResume, setGeneratedResume] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

  const generateResumeWithAI = async () => {
    if (!API_KEY || API_KEY === 'your_api_key_here' || !API_KEY.startsWith('sk-')) {
      alert("⚠️ Invalid API Key: Please ensure you have added a valid OpenAI API key starting with 'sk-' to the .env file.");
      return;
    }
    
    setIsGenerating(true);
    console.log("Starting AI Generation...");

    try {
      const prompt = `
        Create a professional resume for a ${resumeData.jobTitle}.
        User Info:
        - Name: ${resumeData.fullName}
        - Experience: ${resumeData.experience}
        - Skills: ${resumeData.skills}
        - Education: ${resumeData.education}
        
        IMPORTANT: Return ONLY a JSON object with this exact structure:
        {
          "summary": "professional summary text",
          "experience": "polished work history",
          "expertise": ["skill1", "skill2"]
        }
        Do not include any extra text or markdown blocks.
      `;

      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "You are a world-class professional resume writer. Your output must be valid JSON." },
            { role: "user", content: prompt }
          ],
          temperature: 0.5
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("OpenAI API Error:", errorData);
        throw new Error(errorData.error?.message || "Failed to connect to OpenAI");
      }

      const data = await response.json();
      console.log("AI Response Received:", data);

      let content = data.choices[0].message.content;
      
      // Attempt to clean markdown if the AI wrapped it in ```json
      content = content.replace(/```json/g, '').replace(/```/g, '').trim();
      
      setGeneratedResume(content);
      setCurrentStep(3); // Move to review step
    } catch (error) {
      console.error("Generation error:", error);
      alert(`❌ Error: ${error.message}. Check your browser console for more details.`);
    } finally {
      setIsGenerating(false);
    }
  };


  const renderStepContent = () => {
    switch (steps[currentStep].id) {
      case 'personal':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  placeholder="John Doe"
                  className="input-field"
                  value={resumeData.fullName}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Professional Title</label>
                <input 
                  type="text" 
                  name="jobTitle"
                  placeholder="Senior Software Engineer"
                  className="input-field"
                  value={resumeData.jobTitle}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  placeholder="john@example.com"
                  className="input-field"
                  value={resumeData.email}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  placeholder="+1 (555) 000-0000"
                  className="input-field"
                  value={resumeData.phone}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </motion.div>
        );
      case 'experience':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/60">Work Experience (Paste your raw history here)</label>
              <textarea 
                name="experience"
                rows="6"
                placeholder="List your previous roles, responsibilities, and achievements..."
                className="input-field resize-none"
                value={resumeData.experience}
                onChange={handleInputChange}
              />
              <p className="text-xs text-white/40 italic">Don't worry about formatting, our AI will polish this into professional bullet points.</p>
            </div>
          </motion.div>
        );
      case 'skills':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Technical Skills & Expertise</label>
                <input 
                  type="text" 
                  name="skills"
                  placeholder="React, Node.js, Python, AWS, System Design..."
                  className="input-field"
                  value={resumeData.skills}
                  onChange={handleInputChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/60">Education History</label>
                <textarea 
                  name="education"
                  rows="4"
                  placeholder="Degree, University, Graduation Year..."
                  className="input-field resize-none"
                  value={resumeData.education}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </motion.div>
        );
      case 'generate':
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center space-y-8 py-10"
          >
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
              <Sparkles className="w-8 h-8 text-white animate-pulse" />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-bold font-heading">Ready to Engineer Success?</h3>
              <p className="text-white/60 max-w-md mx-auto">
                Our AI will now analyze your inputs and generate a high-impact, professionally formatted resume tailored to industry standards.
              </p>
            </div>
            
            {generatedResume ? (
              <div className="w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <div className="flex justify-center gap-4">
                   <button className="btn-primary flex items-center gap-2">
                      <Download size={18} /> Download PDF
                   </button>
                   <button 
                    onClick={() => {
                      setGeneratedResume(null);
                      setCurrentStep(0);
                    }}
                    className="btn-secondary"
                   >
                      Create New
                   </button>
                </div>
                
                {/* High-Fidelity Resume Document */}
                <div className="w-full max-w-4xl mx-auto bg-white text-black p-12 shadow-[0_0_50px_rgba(255,255,255,0.1)] rounded-sm min-h-[1000px] text-left">
                  <header className="border-b-2 border-black pb-8 mb-8">
                    <h1 className="text-4xl font-bold uppercase tracking-tighter mb-2">{resumeData.fullName}</h1>
                    <p className="text-xl font-medium text-gray-700 mb-4">{resumeData.jobTitle}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span>{resumeData.email}</span>
                      <span>•</span>
                      <span>{resumeData.phone}</span>
                      <span>•</span>
                      <span>{resumeData.location || "Global"}</span>
                    </div>
                  </header>

                  <section className="mb-10">
                    <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Professional Summary</h2>
                    <p className="text-gray-700 leading-relaxed">
                      {(() => {
                        try {
                          const parsed = JSON.parse(generatedResume);
                          return parsed.summary || parsed["Professional Summary"] || generatedResume;
                        } catch (e) {
                          return generatedResume;
                        }
                      })()}
                    </p>
                  </section>

                  <section className="mb-10">
                    <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Core Expertise</h2>
                    <div className="flex flex-wrap gap-2">
                       {(() => {
                        try {
                          const parsed = JSON.parse(generatedResume);
                          const skills = parsed.expertise || parsed.skills || resumeData.skills.split(',');
                          return Array.isArray(skills) ? skills.map((s, i) => (
                            <span key={i} className="bg-gray-100 px-3 py-1 text-sm font-medium">{s.trim()}</span>
                          )) : resumeData.skills.split(',').map((s, i) => (
                            <span key={i} className="bg-gray-100 px-3 py-1 text-sm font-medium">{s.trim()}</span>
                          ));
                        } catch (e) {
                          return resumeData.skills.split(',').map((s, i) => (
                            <span key={i} className="bg-gray-100 px-3 py-1 text-sm font-medium">{s.trim()}</span>
                          ));
                        }
                      })()}
                    </div>
                  </section>

                  <section className="mb-10">
                    <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Experience</h2>
                    <div className="space-y-6">
                       <div className="whitespace-pre-wrap text-gray-700 leading-relaxed font-sans">
                          {(() => {
                            try {
                              const parsed = JSON.parse(generatedResume);
                              return parsed.experience || resumeData.experience;
                            } catch (e) {
                              return resumeData.experience;
                            }
                          })()}
                       </div>
                    </div>
                  </section>


                  <section>
                    <h2 className="text-lg font-bold uppercase tracking-widest border-b border-gray-200 pb-2 mb-4">Education</h2>
                    <p className="text-gray-700 leading-relaxed">{resumeData.education}</p>
                  </section>
                  
                  <footer className="mt-20 pt-8 border-t border-gray-100 text-[10px] text-gray-400 text-center uppercase tracking-widest">
                    Generated by RESUMAI Intelligence — {new Date().getFullYear()}
                  </footer>
                </div>
              </div>
            ) : (
                <button 
                  onClick={generateResumeWithAI}
                  disabled={isGenerating}
                  className="btn-primary flex items-center gap-3 px-12 py-4"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Optimizing Resume...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      Generate AI Resume
                    </>
                  )}
                </button>
            )}
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-20 min-h-[80vh] flex flex-col">
      {/* Steps Progress */}
      <div className="flex justify-between items-center mb-16 relative">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 -z-10" />
        {steps.map((step, idx) => (
          <div 
            key={step.id}
            className={`flex flex-col items-center gap-3 group px-4 bg-black`}
          >
            <div className={`
              w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-500
              ${idx <= currentStep ? 'bg-white border-white text-black' : 'bg-black border-white/20 text-white/40'}
              ${idx === currentStep ? 'shadow-[0_0_30px_rgba(255,255,255,0.3)]' : ''}
            `}>
              <step.icon className="w-5 h-5" />
            </div>
            <span className={`text-[10px] uppercase tracking-widest font-bold ${idx <= currentStep ? 'text-white' : 'text-white/20'}`}>
              {step.title}
            </span>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 glass-card p-8 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-white/20 via-white to-white/20" />
        
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-heading font-bold mb-2">{steps[currentStep].title}</h2>
            <p className="text-white/40 hidden md:block">Fill in the details to customize your professional portfolio.</p>
          </div>
          <div className="text-right">
             <span className="text-2xl font-serif italic text-white/20">Step 0{currentStep + 1}</span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {renderStepContent()}
        </AnimatePresence>

        {/* Navigation Buttons */}
        {currentStep < 3 && (
          <div className="flex justify-between mt-12 border-t border-white/10 pt-8">
            <button 
              onClick={prevStep}
              className={`btn-secondary flex items-center gap-2 ${currentStep === 0 ? 'invisible' : ''}`}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button 
              onClick={nextStep}
              className="btn-primary flex items-center gap-2 group"
            >
              Next Step <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiResumeBuilder;
