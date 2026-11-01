import dns from 'dns';
dns.setDefaultResultOrder('ipv4first');
import { GoogleGenAI } from '@google/genai';
import { searchAgriKnowledge } from '../src/config/agriKnowledgeBase.js';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const testQuestions = [
  'What is the best way to manage rice cultivation?',
  'Why are my tomato leaves turning yellow?',
  'How can I improve soil fertility?',
  'What should I check before irrigating my wheat crop?',
  'What agricultural schemes are currently available?'
];

async function testAll() {
  console.log('=== STARTING TEST OF 5 QUESTIONS ===');
  for (let i = 0; i < testQuestions.length; i++) {
    const q = testQuestions[i];
    console.log(`\n--- Test ${i + 1}: "${q}" ---`);
    const rag = searchAgriKnowledge(q);
    const ragSnippet = rag.length > 0 ? `Verified ICAR context: ${rag[0].crop} - ${rag[0].explanationWhy}` : '';
    
    const t0 = Date.now();
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Farmer question: "${q}"\n${ragSnippet}\nProvide a helpful, expert agricultural response with actionable steps, explaining why, and asking 1-2 relevant follow-up questions.`,
        config: {
          systemInstruction: 'You are Kisan Sahayak AI, an experienced agricultural extension scientist grounded in ICAR research. Be practical, clear, and helpful.'
        }
      });
      console.log(`Answered in ${Date.now() - t0}ms:`);
      console.log(response.text?.substring(0, 250) + '...\n');
    } catch (err) {
      console.error(`FAILED in ${Date.now() - t0}ms:`, err.message || err);
    }
  }
  console.log('=== ALL TESTS COMPLETED ===');
}

testAll();
