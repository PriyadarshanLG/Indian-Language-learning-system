/**
 * Progress Tracking Routes
 * Handles user progress and achievements
 */

import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { Progress } from '../models/Progress.model';
import { auth, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Get user progress for a specific language
router.get('/:language', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { language } = req.params;
    let progress = await Progress.findOne({ userId: req.userId, language });

    // Create initial progress if it doesn't exist
    if (!progress) {
      progress = new Progress({
        userId: req.userId,
        language,
        modules: [
          { moduleNumber: 1, moduleName: 'Introduction & Script', completed: false, completedLessons: [], quizScores: [], lastAccessedAt: new Date() },
          { moduleNumber: 2, moduleName: 'Basic Sentences', completed: false, completedLessons: [], quizScores: [], lastAccessedAt: new Date() },
          { moduleNumber: 3, moduleName: 'Grammar Fundamentals', completed: false, completedLessons: [], quizScores: [], lastAccessedAt: new Date() },
          { moduleNumber: 4, moduleName: 'Review & Practice', completed: false, completedLessons: [], quizScores: [], lastAccessedAt: new Date() },
        ],
      });
      await progress.save();
    }

    return res.json({ progress });
  } catch (error) {
    console.error('Get progress error:', error);
    return res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// Update module progress
router.put(
  '/:language/module/:moduleNumber',
  auth,
  [
    body('lessonId').optional().isString(),
    body('learned').optional().isBoolean(), // when false, remove lessonId from completedLessons
    body('completed').optional().isBoolean(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { language, moduleNumber } = req.params;
      const { lessonId, learned, completed } = req.body;

      const progress = await Progress.findOne({ userId: req.userId, language });
      if (!progress) {
        return res.status(404).json({ error: 'Progress not found' });
      }

      const moduleIndex = progress.modules.findIndex(
        m => m.moduleNumber === parseInt(moduleNumber)
      );

      if (moduleIndex === -1) {
        return res.status(404).json({ error: 'Module not found' });
      }

      if (lessonId) {
        const arr = progress.modules[moduleIndex].completedLessons;
        const has = arr.includes(lessonId);
        if (learned === false && has) {
          // remove lesson
          progress.modules[moduleIndex].completedLessons = arr.filter((l) => l !== lessonId);
        } else if ((learned === undefined || learned === true) && !has) {
          // add lesson
          arr.push(lessonId);
        }
      }

      if (completed !== undefined) {
        progress.modules[moduleIndex].completed = completed;
      }

      progress.modules[moduleIndex].lastAccessedAt = new Date();
      
      // Update overall progress
      const totalLessons = progress.modules.reduce((sum, m) => sum + m.completedLessons.length, 0);
      progress.overallProgress = Math.min(100, (totalLessons / 40) * 100); // Assuming ~40 total lessons

      await progress.save();

      return res.json({ message: 'Progress updated', progress });
    } catch (error) {
      console.error('Update progress error:', error);
      return res.status(500).json({ error: 'Failed to update progress' });
    }
  }
);

// Submit quiz score
router.post(
  '/:language/quiz',
  auth,
  [
    body('moduleNumber').isInt({ min: 1, max: 4 }),
    body('quizId').notEmpty(),
    body('score').isInt({ min: 0 }),
    body('totalQuestions').isInt({ min: 1 }),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { language } = req.params;
      const { moduleNumber, quizId, score, totalQuestions } = req.body;

      const progress = await Progress.findOne({ userId: req.userId, language });
      if (!progress) {
        return res.status(404).json({ error: 'Progress not found' });
      }

      const moduleIndex = progress.modules.findIndex(m => m.moduleNumber === moduleNumber);
      if (moduleIndex === -1) {
        return res.status(404).json({ error: 'Module not found' });
      }

      progress.modules[moduleIndex].quizScores.push({
        quizId,
        score,
        totalQuestions,
        completedAt: new Date(),
      });

      // Award achievement if perfect score
      if (score === totalQuestions) {
        const achievementName = `Perfect Score - Module ${moduleNumber}`;
        const hasAchievement = progress.achievements.some(a => a.name === achievementName);
        
        if (!hasAchievement) {
          progress.achievements.push({
            name: achievementName,
            description: `Achieved a perfect score on a Module ${moduleNumber} quiz`,
            earnedAt: new Date(),
          });
        }
      }

      await progress.save();

      return res.json({ message: 'Quiz score recorded', progress });
    } catch (error) {
      console.error('Submit quiz error:', error);
      return res.status(500).json({ error: 'Failed to submit quiz score' });
    }
  }
);

// Update streak
router.post('/:language/study-session', auth, async (req: AuthRequest, res: Response) => {
  try {
    const { language } = req.params;
    const { studyTimeMinutes } = req.body;

    const progress = await Progress.findOne({ userId: req.userId, language });
    if (!progress) {
      return res.status(404).json({ error: 'Progress not found' });
    }

    // Update streak
    const today = new Date();
    const lastStudy = new Date(progress.lastStudyDate);
    const daysDiff = Math.floor((today.getTime() - lastStudy.getTime()) / (1000 * 60 * 60 * 24));

    if (daysDiff === 1) {
      progress.streakDays += 1;
    } else if (daysDiff > 1) {
      progress.streakDays = 1;
    }

    progress.lastStudyDate = today;
    progress.totalStudyTimeMinutes += studyTimeMinutes || 0;

    await progress.save();

    return res.json({ message: 'Study session recorded', streakDays: progress.streakDays });
  } catch (error) {
    console.error('Study session error:', error);
    return res.status(500).json({ error: 'Failed to record study session' });
  }
});

export default router;
