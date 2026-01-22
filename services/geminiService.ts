
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { Lead, LeadStatus, WorkflowConfig, RefinementOptions, GroundingSource } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateLeads = async (config: WorkflowConfig): Promise<Lead[]> => {
  const prompt = `CRITICAL: Search for and return ONLY real, currently operating businesses in the industry "${config.industry}" located in "${config.location}" that DO NOT HAVE A WEBSITE.
  
  Provide exactly ${config.leadLimit} leads. For each lead, find:
  - businessName: The official name of the business.
  - contactName: The owner, founder, or manager's name.
  - email: A verified contact email if possible, otherwise leave empty or use a generic one like 'info@businessname.com'.
  - phone: The business phone number.
  - website: This field MUST be 'None' or empty, as we are specifically targeting businesses without websites.
  - city: The city they are located in.
  - state: The state they are located in.

  Verification steps:
  1. Use Google Search to find local business listings (Yelp, Yellow Pages, Google Maps) for "${config.industry}" in "${config.location}".
  2. Verify that these businesses do not have a "Website" link or button in their listings.
  3. Only include them if they have a physical presence or clear local footprint but lack a digital home.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            businessName: { type: Type.STRING },
            contactName: { type: Type.STRING },
            email: { type: Type.STRING },
            phone: { type: Type.STRING },
            website: { type: Type.STRING },
            city: { type: Type.STRING },
            state: { type: Type.STRING }
          },
          required: ["businessName", "contactName", "email", "phone", "website", "city", "state"]
        }
      }
    }
  });

  const jsonStr = response.text.trim();
  const leadsRaw = JSON.parse(jsonStr);

  // Extract grounding metadata for transparency
  const groundingSources: GroundingSource[] = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.filter(chunk => chunk.web)
    ?.map(chunk => ({
      title: chunk.web?.title || 'Source',
      uri: chunk.web?.uri || ''
    })) || [];

  return leadsRaw.map((l: any, idx: number) => ({
    ...l,
    id: `lead-${Date.now()}-${idx}`,
    status: LeadStatus.NEW,
    industry: config.industry,
    theme: config.theme,
    location: `${l.city}, ${l.state}`,
    dateAdded: new Date().toISOString().split('T')[0],
    sources: groundingSources
  }));
};

const getBasePrompt = (lead: Lead, theme: string = 'Modern', customTemplate?: string) => {
  if (customTemplate) {
    return `
You are a specialized Web Personalization Agent. I am providing you with a rigid HTML/CSS template and a set of business details.
Your mission is to PERFORM A DEEP PERSONALIZATION of this template for "${lead.businessName}" while STRICTLY maintaining the provided design architecture.

BUSINESS CONTEXT:
- Name: ${lead.businessName}
- Industry: ${lead.industry}
- Location: ${lead.location}
- Phone: ${lead.phone}

STRICT PERSONALIZATION CONSTRAINTS:
1. MANDATORY STRUCTURAL PRESERVATION: Do NOT alter the HTML hierarchy, tag names, or existing CSS class names. Every <div>, <section>, and <span> must remain exactly as provided in the source.
2. CSS INTEGRITY: Keep all existing <style> blocks and inline styles. You may ONLY modify values within CSS variables (e.g., updating --primary-color) or specific hex codes to match an "${theme}" aesthetic appropriate for ${lead.industry}.
3. TEXT CONTENT INJECTION: Replace all placeholder text, headers, and body copy with high-quality, professional, and persuasive copy tailored to ${lead.industry}. Mention their location (${lead.location}) to emphasize local presence.
4. IMAGE SWAPPING: Find all <img> src attributes and CSS background-image properties. Replace their URLs with high-definition, professional Unsplash links (https://images.unsplash.com/...) that visually represent ${lead.industry} at its best.
5. CONTACT DATA: Ensure the business phone number (${lead.phone}) and business name (${lead.businessName}) are accurately injected into their respective placeholders.

THE TEMPLATE TO PERSONALIZE:
${customTemplate}

OUTPUT REQUIREMENT:
Return ONLY the final, modified HTML. No markdown code blocks, no "Here is your site", no commentary. Start directly with <!DOCTYPE html>.`;
  }

  return `
Create a complete, professional, high-converting single-page HTML website for "${lead.businessName}".
Business Details: ${lead.industry} located in ${lead.location}.
Phone: ${lead.phone}
Theme Style: ${theme}

TECHNICAL SPECIFICATIONS:
1. Full HTML5 document including <head> with responsive meta tags.
2. STYLING: Use modern CSS (Flexbox, Grid, CSS Variables) included in a <style> tag.
3. DESIGN: Implement a "${theme}" aesthetic. Use glassmorphism, subtle hover transitions, and premium typography (Inter/Poppins via Google Fonts).
4. IMAGES: Use context-aware Unsplash images (https://images.unsplash.com/...).
5. SECTIONS: 
   - Sticky Navigation
   - Impactful Hero with a unique value proposition for ${lead.businessName}
   - Grid of services typical for ${lead.industry}
   - Local expertise section for ${lead.city}
   - 3 realistic testimonials
   - Visual-only Contact Form + Footer with phone: ${lead.phone}

Return ONLY the complete HTML. No markdown code blocks, no explanations. Start directly with <!DOCTYPE html>.`;
};

export const generateLeadWebsite = async (lead: Lead, customTemplate?: string): Promise<string> => {
  const prompt = getBasePrompt(lead, lead.theme, customTemplate);

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  let html = response.text.trim();
  html = html.replace(/```html\n?/gi, '').replace(/```\n?/g, '').trim();
  return html;
};

export const refineLeadWebsite = async (lead: Lead, currentHtml: string, refinements: RefinementOptions): Promise<string> => {
  const prompt = `
Take this existing HTML for "${lead.businessName}" and modify it based on these specific refinements:
1. Change the primary brand color to: ${refinements.primaryColor}
2. Adjust the tone of the copy to be more: ${refinements.tone}
3. Additional Instructions: ${refinements.customInstructions || 'None'}

Current HTML Code:
${currentHtml}

Return ONLY the updated full HTML code. No talk, no code blocks.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  let html = response.text.trim();
  html = html.replace(/```html\n?/gi, '').replace(/```\n?/g, '').trim();
  return html;
};

export const generateOutreachEmail = async (lead: Lead, liveUrl: string, stripeLink?: string): Promise<string> => {
  let prompt = `Act as a world-class sales copywriter and high-ticket closer.
  Write a short, powerful, and hyper-personalized outreach email for ${lead.businessName}.

  CONTEXT:
  - Lead: ${lead.contactName}
  - Business: ${lead.businessName} in ${lead.city}, ${lead.state}.
  - Unique Hook: You've ALREADY built them a custom, high-converting website demo at ${liveUrl}.
  - Sender: Your Digital Growth Partner.

  STRICT INSTRUCTIONS:
  - Do NOT use generic "I hope this email finds you well" fluff.
  - Open with a local observation or a compliment about their business.
  - Direct them to the demo link: ${liveUrl}.
  - Explain that you built this specifically for them to show what their brand is currently missing.
  
  CALL TO ACTION (CTA):
  ${stripeLink ? 
    `- The ONLY goal is for them to click this Stripe link to purchase the design: ${stripeLink}
     - Frame it as: "I've locked this design for you. If you want it live on your own domain today, you can claim the exclusive rights here: ${stripeLink}"
     - Create a sense of professional urgency (e.g., "I only offer one design per area to keep our partners exclusive").` 
    : 
    `- Ask for a 5-minute chat to discuss how this new look can boost their local bookings.`
  }

  FORMAT:
  - Subject Line: Something curiosity-driven (e.g., "A quick gift for ${lead.businessName}" or "Your new ${lead.city} web demo").
  - Keep the whole email under 150 words.
  - Return ONLY the final email text.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  return response.text.trim();
};
