/**
 * Progress Model
 * Tracks user progress through language modules and lessons
 */

import mongoose, { Document, Schema } from 'mongoose';

interface IModuleProgress {
  moduleNumber: number;
  moduleName: string;
  completed: boolean;
  completedLessons: string[];
  quizScores: Array<{
    quizId: string;
    score: number;
    totalQuestions: number;
    completedAt: Date;
  }>;
  lastAccessedAt: Date;
}

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  language: string;
  overallProgress: number; // Percentage 0-100
  currentModule: number;
  modules: IModuleProgress[];
  streakDays: number;
  lastStudyDate: Date;
  totalStudyTimeMinutes: number;
  vocabularyLearned: number;
  sentencesPracticed: number;
  grammarTopicsMastered: string[];
  achievements: Array<{
    name: string;
    description: string;
    earnedAt: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const moduleProgressSchema = new Schema({
  moduleNumber: { type: Number, required: true },
  moduleName: { type: String, required: true },
  completed: { type: Boolean, default: false },
  completedLessons: [{ type: String }],
  quizScores: [{
    quizId: { type: String, required: true },
    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },
    completedAt: { type: Date, default: Date.now },
  }],
  lastAccessedAt: { type: Date, default: Date.now },
}, { _id: false });

const progressSchema = new Schema<IProgress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    language: {
      type: String,
      required: true,
      enum: ['Hindi', 'Bengali', 'Marathi', 'Telugu', 'Tamil', 'Gujarati', 'Urdu', 'Kannada', 'Odia', 'Malayalam'],
    },
    overallProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    currentModule: {
      type: Number,
      default: 1,
      min: 1,
      max: 4,
    },
    modules: [moduleProgressSchema],
    streakDays: {
      type: Number,
      default: 0,
    },
    lastStudyDate: {
      type: Date,
      default: Date.now,
    },
    totalStudyTimeMinutes: {
      type: Number,
      default: 0,
    },
    vocabularyLearned: {
      type: Number,
      default: 0,
    },
    sentencesPracticed: {
      type: Number,
      default: 0,
    },
    grammarTopicsMastered: [{
      type: String,
    }],
    achievements: [{
      name: { type: String, required: true },
      description: { type: String, required: true },
      earnedAt: { type: Date, default: Date.now },
    }],
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries
progressSchema.index({ userId: 1, language: 1 }, { unique: true });

export const Progress = mongoose.model<IProgress>('Progress', progressSchema);
