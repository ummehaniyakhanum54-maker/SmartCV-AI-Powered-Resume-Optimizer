import { GoogleGenAI } from "@google/genai";
import { ResumeData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function enhanceSummary(currentSummary: string, jobTitle: string): Promise<string> {
  if (!currentSummary) return "";
  const prompt = `You are an expert resume writer. Improve the following professional summary for a ${jobTitle}. Make it impactful, concise, and professional. Return ONLY the improved summary text, no extra formatting or conversational text.\n\nCurrent Summary:\n${currentSummary}`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text?.trim() || currentSummary;
  } catch (error) {
    console.error("AI Enhancement failed:", error);
    return currentSummary;
  }
}

export async function enhanceExperience(description: string, role: string): Promise<string> {
  if (!description) return "";
  const prompt = `You are an expert resume writer. Improve the following job experience description for a ${role}. Rewrite it as strong, action-oriented bullet points that highlight achievements and impact. Start each bullet with an action verb. Return ONLY the bullet points (using standard bullet characters like •), no extra conversational text.\n\nCurrent Description:\n${description}`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text?.trim() || description;
  } catch (error) {
    console.error("AI Enhancement failed:", error);
    return description;
  }
}

export async function enhanceProject(description: string, projectName: string): Promise<string> {
  if (!description) return "";
  const prompt = `You are an expert resume writer. Improve the following project description for a project named "${projectName}". Rewrite it as strong, action-oriented bullet points that highlight technical skills, problem-solving, and impact. Return ONLY the bullet points (using standard bullet characters like •), no extra conversational text.\n\nCurrent Description:\n${description}`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text?.trim() || description;
  } catch (error) {
    console.error("AI Enhancement failed:", error);
    return description;
  }
}

export async function suggestSkills(jobTitle: string, experience: string): Promise<string[]> {
  const prompt = `You are an expert technical recruiter. Based on the job title "${jobTitle}" and the following experience, suggest 5-8 highly relevant professional skills (both hard and soft skills). Return ONLY a comma-separated list of skills, nothing else.\n\nExperience:\n${experience}`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    const text = response.text?.trim() || "";
    return text.split(',').map(s => s.trim()).filter(Boolean);
  } catch (error) {
    console.error("AI Enhancement failed:", error);
    return [];
  }
}

export async function analyzeResume(resumeData: ResumeData, jobDescription?: string): Promise<string> {
  const resumeText = `
Name: ${resumeData.personal.fullName}
Title: ${resumeData.personal.jobTitle}
Summary: ${resumeData.personal.summary}

Experience:
${resumeData.experience.map(e => `${e.role} at ${e.company} (${e.startDate} - ${e.endDate})\n${e.description}`).join('\n\n')}

Projects:
${resumeData.projects.map(p => `${p.name}\n${p.description}`).join('\n\n')}

Education:
${resumeData.education.map(e => `${e.degree} from ${e.school} (${e.startDate} - ${e.endDate})`).join('\n\n')}

Skills: ${resumeData.skills.join(', ')}
Languages: ${resumeData.languages.map(l => `${l.name} (${l.proficiency})`).join(', ')}
  `.trim();

  const prompt = `You are an expert AI career coach, resume writer, and ATS (Applicant Tracking System) analyzer.

Analyze the provided resume and (if available) the job description. Generate a complete, structured response with the following sections:

1. ATS SCORE
- Give a score out of 100
- Brief explanation of the score

2. KEY STRENGTHS
- Highlight 3–5 strong points in the resume

3. WEAKNESSES / IMPROVEMENTS
- List clear issues in content, formatting, or clarity

4. KEYWORD OPTIMIZATION
- Missing keywords or skills
- Suggestions to improve ATS ranking

5. EXPERIENCE ENHANCEMENT
- Rewrite 2–3 experience bullet points using strong action verbs and measurable impact

6. SKILL SUGGESTIONS
- Add relevant technical and soft skills based on current industry trends

7. PROFESSIONAL SUMMARY
- Generate a 3–4 line impactful, ATS-friendly summary

8. JOB MATCH ANALYSIS (if job description is provided)
- Match percentage (0–100%)
- Matching skills
- Missing skills
- Suggestions to tailor resume for this role

9. FINAL ACTIONABLE TIPS
- 3–5 concise steps to immediately improve the resume

Keep the output:
- Structured with markdown headings (e.g., ### 1. ATS SCORE)
- Concise but impactful
- Easy to display in a web app UI

Resume:
${resumeText}

Job Description (optional):
${jobDescription || "Not provided"}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview", // Use pro for complex analysis
      contents: prompt,
    });
    return response.text?.trim() || "Analysis failed to generate.";
  } catch (error) {
    console.error("ATS Analysis failed:", error);
    throw new Error("Failed to analyze resume. Please try again.");
  }
}
