/**
 * User Routes
 * Handles user profile and preferences
 */

import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { User } from '../models/User.model';
import { auth, AuthRequest } from '../middleware/auth.middleware';

const router = Router();

// Get user profile
router.get('/profile', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({ user });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user profile
router.put(
  '/profile',
  auth,
  [
    body('name').optional().trim().isLength({ min: 2 }),
    body('learningGoals').optional().trim().isLength({ max: 500 }),
  ],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({ errors: errors.array() });
        return;
      }

      const updates = req.body;
      const user = await User.findByIdAndUpdate(
        req.userId,
        { $set: updates },
        { new: true, runValidators: true }
      ).select('-password');

      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      res.json({ message: 'Profile updated successfully', user });
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ error: 'Failed to update profile' });
    }
  }
);

// Add learning language
router.post(
  '/languages/add',
  auth,
  [body('language').notEmpty().trim()],
  async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { language } = req.body;
      
      const user = await User.findById(req.userId);
      if (!user) {
        res.status(404).json({ error: 'User not found' });
        return;
      }

      if (user.learningLanguages.includes(language)) {
        res.status(400).json({ error: 'Language already added' });
        return;
      }

      user.learningLanguages.push(language);
      await user.save();

      res.json({ message: 'Language added successfully', learningLanguages: user.learningLanguages });
    } catch (error) {
      console.error('Add language error:', error);
      res.status(500).json({ error: 'Failed to add language' });
    }
  }
);

// Remove learning language
router.delete('/languages/:language', auth, async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { language } = req.params;
    
    const user = await User.findById(req.userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    user.learningLanguages = user.learningLanguages.filter(lang => lang !== language);
    await user.save();

    res.json({ message: 'Language removed successfully', learningLanguages: user.learningLanguages });
  } catch (error) {
    console.error('Remove language error:', error);
    res.status(500).json({ error: 'Failed to remove language' });
  }
});

export default router;
