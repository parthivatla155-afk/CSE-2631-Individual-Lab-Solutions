export interface SampleCase {
  label: string;
  input: string;
  output: string;
}

export interface RunnerField {
  key: string;
  label: string;
  placeholder: string;
  defaultValue: string;
  helper?: string;
  type?: 'text' | 'number' | 'textarea';
}

export interface RunnerPreset {
  label: string;
  values: Record<string, string>;
}

export interface Problem {
  id: string;
  sheetNumber: number;
  questionNumber: number;
  title: string;
  fileName: string;
  className: string;
  courseOutcome: string;
  learningLevel: string;
  marks: number;
  statement: string;
  samples: SampleCase[];
  algorithm: string[];
  javaCode: string;
  expectedConsoleOutput: string;
  timeComplexity: string;
  spaceComplexity: string;
  approach: string;
  dataStructure: string;
  notes?: string;
  noJavaCollections: boolean;
  runnerFields: RunnerField[];
  runnerPresets?: RunnerPreset[];
}

export interface LabSheet {
  sheetNumber: number;
  title: string;
  shortTitle: string;
  objective: string;
  courseOutcome: string;
  imagePath: string;
  imageAlt: string;
  imageCaption: string;
  specialNote?: string;
  problemCount: number;
}
