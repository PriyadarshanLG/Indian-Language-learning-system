/**
 * Gemini AI Routes
 * Handles all Gemini API-powered features
 */

import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { auth, AuthRequest } from '../middleware/auth.middleware';
import geminiService from '../services/gemini.service';

const router = Router();

// Generate fun fact about a language
router.get('/fun-fact/:language', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { language } = req.params;
    const funFact = await geminiService.generateFunFact(language);
    
    res.json({ funFact });
  } catch (error) {
    console.error('Fun fact error:', error);
    res.status(500).json({ error: 'Failed to generate fun fact' });
  }
});

// Generate character practice words
router.post(
  '/character-practice',
  auth,
  [
    body('language').notEmpty(),
    body('character').notEmpty(),
    body('count').optional().isInt({ min: 1, max: 10 }),
  ],
    async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          res.status(400).json({ errors: errors.array() });
          return;
      }

      const { language, character, count } = req.body;
      const words = await geminiService.generateCharacterPractice(language, character, count || 5);
      
      res.json({ words });
    } catch (error) {
      console.error('Character practice error:', error);
      res.status(500).json({ error: 'Failed to generate character practice' });
    }
  }
);

// Generate role-play scenario
router.post(
  '/roleplay',
  auth,
  [body('language').notEmpty(), body('scenario').notEmpty(), body('userLevel').optional()],
    async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          res.status(400).json({ errors: errors.array() });
          return;
      }

      const { language, scenario, userLevel } = req.body;
      const rolePlay = await geminiService.generateRolePlayScenario(language, scenario, userLevel);
      
      res.json(rolePlay);
    } catch (error) {
      console.error('Role-play error:', error);
      res.status(500).json({ error: 'Failed to generate role-play scenario' });
    }
  }
);

// Generate contextual vocabulary
router.post(
  '/vocabulary',
  auth,
  [
    body('language').notEmpty(),
    body('topic').notEmpty(),
    body('wordCount').optional().isInt({ min: 1, max: 20 }),
  ],
    async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          res.status(400).json({ errors: errors.array() });
          return;
      }

      const { language, topic, wordCount } = req.body;
      const vocabulary = await geminiService.generateContextualVocabulary(
        language,
        topic,
        wordCount || 10
      );
      
      res.json({ vocabulary });
    } catch (error) {
      console.error('Vocabulary generation error:', error);
      res.status(500).json({ error: 'Failed to generate vocabulary' });
    }
  }
);

// Generate sentence from keywords
router.post(
  '/sentence-builder',
  auth,
  [body('language').notEmpty(), body('keywords').isArray().notEmpty(), body('userLevel').optional()],
    async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          res.status(400).json({ errors: errors.array() });
          return;
      }

      const { language, keywords, userLevel } = req.body;
      const sentence = await geminiService.generateSentenceFromKeywords(
        language,
        keywords,
        userLevel
      );
      
      res.json(sentence);
    } catch (error) {
      console.error('Sentence builder error:', error);
      res.status(500).json({ error: 'Failed to generate sentence' });
    }
  }
);

// Correct and explain sentence
router.post(
  '/correct-sentence',
  auth,
  [body('language').notEmpty(), body('sentence').notEmpty()],
    async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          res.status(400).json({ errors: errors.array() });
          return;
      }

      const { language, sentence } = req.body;
      const correction = await geminiService.correctSentence(language, sentence);
      
      res.json(correction);
    } catch (error) {
      console.error('Sentence correction error:', error);
      res.status(500).json({ error: 'Failed to correct sentence' });
    }
  }
);

// Simplify grammar explanation
router.post(
  '/simplify-grammar',
  auth,
  [
    body('language').notEmpty(),
    body('grammarTopic').notEmpty(),
    body('currentExplanation').notEmpty(),
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { language, grammarTopic, currentExplanation } = req.body;
      const simplified = await geminiService.simplifyGrammarRule(
        language,
        grammarTopic,
        currentExplanation
      );
      
      res.json(simplified);
      return;
    } catch (error) {
      console.error('Grammar simplification error:', error);
      res.status(500).json({ error: 'Failed to simplify grammar' });
    }
  }
);

// Generate adaptive quiz
router.post(
  '/adaptive-quiz',
  auth,
  [
    body('language').notEmpty(),
    body('topics').isArray().notEmpty(),
    body('difficulty').notEmpty(),
    body('questionCount').optional().isInt({ min: 1, max: 20 }),
  ],
    async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          res.status(400).json({ errors: errors.array() });
          return;
      }

      const { language, topics, difficulty, questionCount } = req.body;
      const quiz = await geminiService.generateAdaptiveQuiz(
        language,
        topics,
        difficulty,
        questionCount || 5
      );
      
      res.json({ questions: quiz });
    } catch (error) {
      console.error('Adaptive quiz error:', error);
      res.status(500).json({ error: 'Failed to generate quiz' });
    }
  }
);

// Generate reading passage
router.post(
  '/reading-passage',
  auth,
  [body('language').notEmpty(), body('topic').notEmpty(), body('difficulty').notEmpty()],
    async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          res.status(400).json({ errors: errors.array() });
          return;
      }

      const { language, topic, difficulty } = req.body;
      const passage = await geminiService.generateReadingPassage(language, topic, difficulty);
      
      res.json(passage);
    } catch (error) {
      console.error('Reading passage error:', error);
      res.status(500).json({ error: 'Failed to generate reading passage' });
    }
  }
);

// Conversation practice
router.post(
  '/conversation',
  auth,
  [
    body('language').notEmpty(),
    body('userMessage').notEmpty(),
    body('conversationHistory').optional().isArray(),
    body('userLevel').optional(),
  ],
    async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
          res.status(400).json({ errors: errors.array() });
          return;
      }

      const { language, userMessage, conversationHistory, userLevel } = req.body;
      const response = await geminiService.conversationPractice(
        language,
        userMessage,
        conversationHistory || [],
        userLevel
      );
      
      res.json(response);
    } catch (error) {
      console.error('Conversation practice error:', error);
      res.status(500).json({ error: 'Failed to generate conversation response' });
    }
  }
);

// Daily-use sentences (public)
router.post(
  '/daily-sentences',
  [body('language').notEmpty(), body('count').optional().isInt({ min: 1, max: 100 })],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const { language, count } = req.body;
      const items = await geminiService.generateDailySentences(language, count || 100);
      res.json({ sentences: items });
    } catch (error) {
      console.error('Daily sentences error:', error);
      res.status(500).json({ error: 'Failed to generate daily sentences' });
    }
  }
);

export default router;
