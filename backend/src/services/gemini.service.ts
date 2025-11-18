/**
 * Gemini AI Service
 * Handles all interactions with Google's Gemini API for personalized learning
 */

import { GoogleGenerativeAI, GenerativeModel } from '@google/generative-ai';
import { config } from '../config/config';

class GeminiService {
  private genAI!: GoogleGenerativeAI;
  private model!: GenerativeModel;

  constructor() {
    if (!config.geminiApiKey) {
      console.warn('GEMINI_API_KEY is not configured. Gemini features are disabled until a key is provided.');
      return;
    }

    this.genAI = new GoogleGenerativeAI(config.geminiApiKey);
    this.model = this.genAI.getGenerativeModel({ model: config.geminiModel });
  }

  /**
   * Generate a fun fact about a specific language
   */
  async generateFunFact(language: string): Promise<string> {
    const prompt = `Generate one interesting and educational fun fact about the ${language} language or its culture. 
    Keep it concise (2-3 sentences) and engaging for language learners. Focus on linguistic features, cultural significance, 
    or historical context.`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Error generating fun fact:', error);
      throw new Error('Failed to generate fun fact');
    }
  }

  /**
   * Generate custom character practice words
   */
  async generateCharacterPractice(
    language: string,
    character: string,
    count: number = 5
  ): Promise<string[]> {
    const prompt = `Generate ${count} simple words in ${language} that prominently feature or start with the character "${character}". 
    Provide each word with its romanization and English translation in this format: "word (romanization) - translation".
    Make sure the words are common and useful for beginners.`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      return text.split('\n').filter(line => line.trim().length > 0);
    } catch (error) {
      console.error('Error generating character practice:', error);
      throw new Error('Failed to generate character practice');
    }
  }

  /**
   * Generate role-play dialogue scenarios
   */
  async generateRolePlayScenario(
    language: string,
    scenario: string,
    userLevel: string = 'beginner'
  ): Promise<{
    dialogue: Array<{ speaker: string; text: string; translation: string; romanization: string }>;
    context: string;
  }> {
    const prompt = `Create a realistic dialogue scenario in ${language} for a ${userLevel} learner.
    Scenario: ${scenario}
    
    Provide:
    1. A brief context description (1-2 sentences)
    2. A dialogue with 4-6 exchanges between two people (Person A and Person B)
    3. For each line, include: the original text, English translation, and romanization
    
    Format your response as JSON with this structure:
    {
      "context": "description",
      "dialogue": [
        {
          "speaker": "Person A",
          "text": "original text",
          "translation": "English translation",
          "romanization": "romanized text"
        }
      ]
    }`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extract JSON from response (handling code blocks)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error generating role-play scenario:', error);
      throw new Error('Failed to generate role-play scenario');
    }
  }

  /**
   * Generate contextual vocabulary based on a topic
   */
  async generateContextualVocabulary(
    language: string,
    topic: string,
    wordCount: number = 10
  ): Promise<Array<{ word: string; translation: string; romanization: string; exampleSentence: string }>> {
    const prompt = `Generate ${wordCount} useful ${language} words related to "${topic}".
    For each word, provide:
    1. The word in ${language}
    2. English translation
    3. Romanization
    4. A simple example sentence in ${language} with English translation
    
    Format as JSON array:
    [
      {
        "word": "word in target language",
        "translation": "English translation",
        "romanization": "romanized form",
        "exampleSentence": "sentence (romanization) - English translation"
      }
    ]`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error generating vocabulary:', error);
      throw new Error('Failed to generate vocabulary');
    }
  }

  /**
   * Generate sentence from keywords
   */
  async generateSentenceFromKeywords(
    language: string,
    keywords: string[],
    userLevel: string = 'beginner'
  ): Promise<{ sentence: string; translation: string; romanization: string; explanation: string }> {
    const prompt = `Create a grammatically correct ${language} sentence using these keywords: ${keywords.join(', ')}.
    The sentence should be appropriate for a ${userLevel} level learner.
    
    Provide:
    1. The sentence in ${language}
    2. English translation
    3. Romanization
    4. Brief grammatical explanation
    
    Format as JSON:
    {
      "sentence": "sentence in target language",
      "translation": "English translation",
      "romanization": "romanized form",
      "explanation": "grammatical explanation"
    }`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error generating sentence:', error);
      throw new Error('Failed to generate sentence');
    }
  }

  /**
   * Correct and explain grammar errors
   */
  async correctSentence(
    language: string,
    sentence: string
  ): Promise<{
    isCorrect: boolean;
    correctedSentence?: string;
    errors: Array<{ error: string; correction: string; explanation: string }>;
    suggestions?: string[];
  }> {
    const prompt = `Analyze this ${language} sentence for grammatical correctness: "${sentence}"
    
    Provide:
    1. Whether it's correct (true/false)
    2. If incorrect, the corrected version
    3. List of errors with explanations
    4. Suggestions for improvement
    
    Format as JSON:
    {
      "isCorrect": boolean,
      "correctedSentence": "corrected sentence (if applicable)",
      "errors": [
        {
          "error": "what was wrong",
          "correction": "how to fix it",
          "explanation": "why it was wrong"
        }
      ],
      "suggestions": ["optional improvement suggestions"]
    }`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error correcting sentence:', error);
      throw new Error('Failed to correct sentence');
    }
  }

  /**
   * Simplify grammar explanation
   */
  async simplifyGrammarRule(
    language: string,
    grammarTopic: string,
    currentExplanation: string
  ): Promise<{ simplified: string; analogy: string; examples: string[] }> {
    const prompt = `Simplify this ${language} grammar concept for beginners:
    Topic: ${grammarTopic}
    Current explanation: ${currentExplanation}
    
    Provide:
    1. A simplified explanation (as if explaining to a 10-year-old)
    2. A helpful analogy or comparison
    3. 3-4 simple examples
    
    Format as JSON:
    {
      "simplified": "easy-to-understand explanation",
      "analogy": "helpful analogy",
      "examples": ["example 1", "example 2", "example 3"]
    }`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error simplifying grammar:', error);
      throw new Error('Failed to simplify grammar rule');
    }
  }

  /**
   * Generate adaptive quiz questions
   */
  async generateAdaptiveQuiz(
    language: string,
    topics: string[],
    difficulty: string,
    questionCount: number = 5
  ): Promise<Array<{
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
    difficulty: string;
  }>> {
    const prompt = `Generate ${questionCount} multiple-choice quiz questions in ${language}.
    Topics: ${topics.join(', ')}
    Difficulty: ${difficulty}
    
    Format as JSON array:
    [
      {
        "question": "question text",
        "options": ["option 1", "option 2", "option 3", "option 4"],
        "correctAnswer": 0,
        "explanation": "why this is correct",
        "difficulty": "${difficulty}"
      }
    ]`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error generating quiz:', error);
      throw new Error('Failed to generate adaptive quiz');
    }
  }

  /**
   * Generate reading passage
   */
  async generateReadingPassage(
    language: string,
    topic: string,
    difficulty: string
  ): Promise<{
    title: string;
    text: string;
    translation: string;
    vocabulary: Array<{ word: string; meaning: string }>;
    comprehensionQuestions: Array<{ question: string; answer: string }>;
  }> {
    const prompt = `Create a short reading passage in ${language} about "${topic}" for ${difficulty} learners.
    
    Include:
    1. An engaging title
    2. The passage (4-6 sentences)
    3. English translation
    4. 5-7 key vocabulary words with meanings
    5. 3 comprehension questions with answers
    
    Format as JSON:
    {
      "title": "title",
      "text": "passage in target language",
      "translation": "English translation",
      "vocabulary": [{"word": "word", "meaning": "meaning"}],
      "comprehensionQuestions": [{"question": "question", "answer": "answer"}]
    }`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error generating reading passage:', error);
      throw new Error('Failed to generate reading passage');
    }
  }

  /**
   * Conversation practice with AI
   */
  async conversationPractice(
    language: string,
    userMessage: string,
    conversationHistory: Array<{ role: string; message: string }>,
    userLevel: string = 'beginner'
  ): Promise<{
    response: string;
    translation: string;
    romanization: string;
    feedback: string;
    suggestions: string[];
  }> {
    const historyContext = conversationHistory
      .map(msg => `${msg.role}: ${msg.message}`)
      .join('\n');

    const prompt = `You are a ${language} language tutor having a conversation with a ${userLevel} learner.
    
    Conversation history:
    ${historyContext}
    
    User's message: ${userMessage}
    
    Respond naturally in ${language}, then provide:
    1. Your response in ${language}
    2. English translation
    3. Romanization
    4. Constructive feedback on the user's message (grammar, vocabulary, naturalness)
    5. Suggestions for improvement
    
    Format as JSON:
    {
      "response": "your response in target language",
      "translation": "English translation",
      "romanization": "romanized form",
      "feedback": "feedback on user's message",
      "suggestions": ["suggestion 1", "suggestion 2"]
    }`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error in conversation practice:', error);
      throw new Error('Failed to generate conversation response');
    }
  }

  /**
   * Generate daily-use sentences (native script + English translation)
   */
  async generateDailySentences(
    language: string,
    count: number = 20
  ): Promise<Array<{ native: string; translation: string }>> {
    const safeCount = Math.min(50, Math.max(1, count));
    const prompt = `Provide ${safeCount} very common daily-use sentences in ${language}.
Only output the native ${language} sentence and its English translation.
Return strictly as a JSON array of objects like:
[
  {"native": "<sentence in native script>", "translation": "<English>"}
]
Keep sentences short and useful for beginners.`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      throw new Error('Invalid response format');
    } catch (error) {
      console.error('Error generating daily sentences:', error);
      throw new Error('Failed to generate daily sentences');
    }
  }
}

export default new GeminiService();
