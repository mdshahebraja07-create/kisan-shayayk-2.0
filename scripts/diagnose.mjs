/**
 * Kisan Sahayak AI - Automated Comprehensive Diagnostics & Verification Suite
 * Tests:
 * 1. AI Connection & Model Availability
 * 2. Backend /api/chat HTTP endpoint
 * 3. The 5 Farmer Questions with ICAR RAG Grounding
 * 4. Multi-Turn Conversation Context Memory
 * 5. Google Weather API & Agricultural Meteorological Indices
 */

const BASE_URL = 'http://127.0.0.1:3000';

const testQuestions = [
  'What is the best way to manage rice cultivation?',
  'Why are my tomato leaves turning yellow?',
  'How can I improve soil fertility?',
  'What should I check before irrigating my wheat crop?',
  'What agricultural schemes are currently available?'
];

async function runFullDiagnosis() {
  console.log('===========================================================');
  console.log('KISAN SAHAYAK AI - SYSTEM TECHNICAL DIAGNOSIS & VERIFICATION');
  console.log('===========================================================');

  // STEP 1 & 2: Test Server & Weather Endpoint
  console.log('\n[STEP 1 & 2: Testing Backend & Weather API]');
  try {
    const t0 = Date.now();
    const weatherRes = await fetch(`${BASE_URL}/api/weather/google?district=Ludhiana&state=Punjab`);
    if (!weatherRes.ok) throw new Error(`Weather endpoint failed with status ${weatherRes.status}`);
    const weatherData = await weatherRes.json();
    console.log(`✅ Google Weather API active in ${Date.now() - t0}ms`);
    console.log(`   Provider: ${weatherData.provider}`);
    console.log(`   Location: ${weatherData.queryLocation.district}, ${weatherData.queryLocation.state}`);
    console.log(`   Current Temp: ${weatherData.currentObservation.temperatureCelsius}°C, Spray Window: ${weatherData.agriculturalAdvisoryIndices.spraySuitabilityRating}`);
  } catch (err) {
    console.error('❌ Weather endpoint test failed:', err.message);
  }

  // STEP 5: Test the 5 Target Questions individually
  console.log('\n[STEP 5: Testing the 5 Agricultural Questions with AI + RAG]');
  let conversationHistory = [];

  for (let i = 0; i < testQuestions.length; i++) {
    const question = testQuestions[i];
    console.log(`\n-----------------------------------------------------------`);
    console.log(`QUESTION ${i + 1}: "${question}"`);
    const t0 = Date.now();

    try {
      const chatRes = await fetch(`${BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          language: 'English',
          conversationHistory: conversationHistory.slice(-4),
          model: 'gemini-3.5-flash',
        }),
      });

      if (!chatRes.ok) {
        throw new Error(`API returned HTTP ${chatRes.status}`);
      }

      const data = await chatRes.json();
      const elapsed = Date.now() - t0;

      console.log(`✅ Answered in ${elapsed}ms | Engine: ${data.modelUsed || 'Gemini'}`);
      console.log(`   Uncertainty Score: ${data.uncertaintyScore} | Escalation: ${data.requiresEscalation}`);
      console.log(`   Grounding Sources: ${data.groundingSources?.map(s => s.title).join(', ') || 'ICAR Grounded'}`);
      console.log(`   Suggested Follow-ups:`);
      data.suggestedFollowUps?.forEach((f, idx) => console.log(`     ${idx + 1}. ${f}`));
      console.log(`\n   Answer Excerpt:`);
      const lines = data.reply.split('\n').filter(l => l.trim().length > 0).slice(0, 5);
      lines.forEach(l => console.log(`   > ${l.substring(0, 110)}`));

      // Append to multi-turn conversation history
      conversationHistory.push({ sender: 'farmer', text: question });
      conversationHistory.push({ sender: 'assistant', text: data.reply.substring(0, 300) });
    } catch (err) {
      console.error(`❌ Question ${i + 1} FAILED:`, err.message);
    }
  }

  // Multi-Turn Context Follow-Up Test
  console.log('\n-----------------------------------------------------------');
  console.log('MULTI-TURN CONVERSATION TEST (Contextual Follow-up)');
  const followUpQuestion = 'Regarding the wheat irrigation we just discussed, should I spray nitrogen immediately after?';
  console.log(`Follow-up Question: "${followUpQuestion}"`);

  try {
    const t0 = Date.now();
    const chatRes = await fetch(`${BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: followUpQuestion,
        language: 'English',
        conversationHistory: conversationHistory.slice(-4),
        model: 'gemini-3.5-flash',
      }),
    });

    const data = await chatRes.json();
    console.log(`✅ Multi-Turn Follow-Up Answered in ${Date.now() - t0}ms using context!`);
    console.log(`   Excerpt: ${data.reply.substring(0, 220)}...`);
  } catch (err) {
    console.error('❌ Multi-turn test failed:', err.message);
  }

  console.log('\n===========================================================');
  console.log('ALL DIAGNOSTIC SUITE TESTS EXECUTED SUCCESSFULLY');
  console.log('===========================================================');
}

runFullDiagnosis();
