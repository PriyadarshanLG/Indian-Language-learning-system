/**
 * Language Content Routes
 * Provides access to structured language content
 */

import { Router, Request, Response } from 'express';
import { LanguageContent } from '../models/LanguageContent.model';
import { auth } from '../middleware/auth.middleware';

const router = Router();

// Get all available languages
router.get('/', auth, async (_req: Request, res: Response): Promise<void> => {
  try {
    const languages = await LanguageContent.find({}, 'language scriptName');
    res.json({ languages });
  } catch (error) {
    console.error('Get languages error:', error);
    res.status(500).json({ error: 'Failed to fetch languages' });
  }
});

// Get specific language content
router.get('/:language', auth, async (req: Request, res: Response): Promise<void> => {
  try {
    const { language } = req.params;
    const content = await LanguageContent.findOne({ language });
    
    if (!content) {
      res.status(404).json({ error: 'Language not found' });
      return;
    }

    res.json({ content });
  } catch (error) {
    console.error('Get language content error:', error);
    res.status(500).json({ error: 'Failed to fetch language content' });
  }
});

// Get specific module content
router.get('/:language/module/:moduleNumber', auth, async (req: Request, res: Response): Promise<void> => {
  try {
    const { language, moduleNumber } = req.params;
    const content = await LanguageContent.findOne({ language });
    
    if (!content) {
      res.status(404).json({ error: 'Language not found' });
      return;
    }

    const moduleKey = `module${moduleNumber}` as keyof typeof content;
    const moduleContent = content[moduleKey];

    if (!moduleContent) {
      res.status(404).json({ error: 'Module not found' });
      return;
    }

    res.json({ module: moduleContent });
  } catch (error) {
    console.error('Get module content error:', error);
    res.status(500).json({ error: 'Failed to fetch module content' });
  }
});

export default router;
