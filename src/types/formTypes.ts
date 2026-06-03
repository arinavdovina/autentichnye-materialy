export type PromptCategory =
  | "lesson_plan"
  | "warmup"
  | "comprehension"
  | "language_work"
  | "productive"
  | "discussion"
  | "creative"
  | "";

export interface FormData {
  // Step 1 - Basic info
  studentAge: string;
  level: string;
  targetLanguage: string;
  lessonDuration: string;
  topic: string;
  lessonGoal: string;
  targetLexis: string;
  targetGrammar: string;
  authenticMaterial: string;
  authenticMaterialType: string;

  // Step 2 - Prompt type
  promptCategory: PromptCategory;
  lessonStage: string;

  // Step 3 - Options per category
  // Lesson plan
  lessonPlanTaskTypes: string[];

  // Warmup
  warmupType: string;
  warmupStyle: string;

  // Comprehension
  comprehensionType: string; // general | detailed
  comprehensionTask: string;

  // Language work
  languageWorkType: string; // new_material | noticing | controlled
  languageTask: string;

  // Productive / main task
  productiveMode: string; // speaking | writing
  productiveTask: string;
  productiveFormat: string;

  // Discussion
  discussionStyle: string;
  discussionTone: string;

  // Creative tasks
  creativeTaskType: string;

  // Extra
  exampleTask: string;
  additionalNotes: string;
}

export const defaultFormData: FormData = {
  studentAge: "",
  level: "",
  targetLanguage: "",
  lessonDuration: "60",
  topic: "",
  lessonGoal: "",
  targetLexis: "",
  targetGrammar: "",
  authenticMaterial: "",
  authenticMaterialType: "video",

  promptCategory: "",
  lessonStage: "",

  lessonPlanTaskTypes: [],

  warmupType: "",
  warmupStyle: "",

  comprehensionType: "general",
  comprehensionTask: "",

  languageWorkType: "new_material",
  languageTask: "",

  productiveMode: "speaking",
  productiveTask: "",
  productiveFormat: "",

  discussionStyle: "",
  discussionTone: "informal",

  creativeTaskType: "",

  exampleTask: "",
  additionalNotes: "",
};
