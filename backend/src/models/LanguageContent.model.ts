/**
 * Language Content Model
 * Stores structured content for each language module
 */

import mongoose, { Document, Schema } from 'mongoose';

interface ICharacter {
  character: string;
  romanization: string;
  pronunciation: string;
  audioUrl?: string;
  exampleWords?: string[];
}

interface ISentence {
  sentence: string;
  translation: string;
  romanization: string;
  audioUrl?: string;
  context?: string;
}

interface IGrammarRule {
  title: string;
  explanation: string;
  examples: Array<{
    original: string;
    translation: string;
    breakdown?: string;
  }>;
  commonMistakes?: string[];
}

export interface ILanguageContent extends Document {
  language: string;
  scriptName: string;
  module1: {
    introduction: string;
    funFacts: string[];
    vowels: ICharacter[];
    consonants: ICharacter[];
    numerals: ICharacter[];
    conjunctConsonants: ICharacter[];
  };
  module2: {
    greetings: ISentence[];
    personalPronouns: Array<{
      english: string;
      translation: string;
      romanization: string;
    }>;
    essentialPhrases: ISentence[];
    dailyConversations: Array<{
      topic: string;
      dialogue: ISentence[];
    }>;
  };
  module3: {
    nounsAndPronouns: IGrammarRule;
    verbsAndTenses: IGrammarRule;
    adjectivesAndAdverbs: IGrammarRule;
    sentenceStructure: IGrammarRule;
    prepositions: IGrammarRule;
    connectingSentences: IGrammarRule;
  };
  module4: {
    quizzes: Array<{
      id: string;
      title: string;
      questions: Array<{
        question: string;
        options: string[];
        correctAnswer: number;
        explanation: string;
      }>;
    }>;
    readingPassages: Array<{
      title: string;
      text: string;
      translation: string;
      level: 'beginner' | 'intermediate' | 'advanced';
    }>;
    speakingPrompts: Array<{
      prompt: string;
      expectedResponse: string;
      hints: string[];
    }>;
  };
  createdAt: Date;
  updatedAt: Date;
}

const characterSchema = new Schema({
  character: { type: String, required: true },
  romanization: { type: String, required: true },
  pronunciation: { type: String, required: true },
  audioUrl: String,
  exampleWords: [String],
}, { _id: false });

const sentenceSchema = new Schema({
  sentence: { type: String, required: true },
  translation: { type: String, required: true },
  romanization: { type: String, required: true },
  audioUrl: String,
  context: String,
}, { _id: false });

const grammarRuleSchema = new Schema({
  title: { type: String, required: true },
  explanation: { type: String, required: true },
  examples: [{
    original: { type: String, required: true },
    translation: { type: String, required: true },
    breakdown: String,
  }],
  commonMistakes: [String],
}, { _id: false });

const languageContentSchema = new Schema<ILanguageContent>(
  {
    language: {
      type: String,
      required: true,
      unique: true,
      enum: ['Hindi', 'Bengali', 'Marathi', 'Telugu', 'Tamil', 'Gujarati', 'Urdu', 'Kannada', 'Odia', 'Malayalam'],
    },
    scriptName: {
      type: String,
      required: true,
    },
    module1: {
      introduction: String,
      funFacts: [String],
      vowels: [characterSchema],
      consonants: [characterSchema],
      numerals: [characterSchema],
      conjunctConsonants: [characterSchema],
    },
    module2: {
      greetings: [sentenceSchema],
      personalPronouns: [{
        english: String,
        translation: String,
        romanization: String,
      }],
      essentialPhrases: [sentenceSchema],
      dailyConversations: [{
        topic: String,
        dialogue: [sentenceSchema],
      }],
    },
    module3: {
      nounsAndPronouns: grammarRuleSchema,
      verbsAndTenses: grammarRuleSchema,
      adjectivesAndAdverbs: grammarRuleSchema,
      sentenceStructure: grammarRuleSchema,
      prepositions: grammarRuleSchema,
      connectingSentences: grammarRuleSchema,
    },
    module4: {
      quizzes: [{
        id: String,
        title: String,
        questions: [{
          question: String,
          options: [String],
          correctAnswer: Number,
          explanation: String,
        }],
      }],
      readingPassages: [{
        title: String,
        text: String,
        translation: String,
        level: { type: String, enum: ['beginner', 'intermediate', 'advanced'] },
      }],
      speakingPrompts: [{
        prompt: String,
        expectedResponse: String,
        hints: [String],
      }],
    },
  },
  {
    timestamps: true,
  }
);

export const LanguageContent = mongoose.model<ILanguageContent>('LanguageContent', languageContentSchema);
