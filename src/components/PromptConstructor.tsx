import { useState } from "react";
import StepIndicator from "./StepIndicator";
import Step1BasicInfo from "./steps/Step1BasicInfo";
import Step2PromptType from "./steps/Step2PromptType";
import Step3Options from "./steps/Step3Options";
import Step4Result from "./steps/Step4Result";
import { FormData, defaultFormData } from "../types/formTypes";

const STEPS = [
  { id: 1, label: "Базовая информация" },
  { id: 2, label: "Тип промпта" },
  { id: 3, label: "Детали задания" },
  { id: 4, label: "Готовый промпт" },
];

export default function PromptConstructor() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(defaultFormData);

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData((prev: FormData) => ({ ...prev, ...updates }));
  };

  const goNext = () => setCurrentStep((s) => Math.min(s + 1, 4));
  const goPrev = () => setCurrentStep((s) => Math.max(s - 1, 1));
  const reset = () => {
    setFormData(defaultFormData);
    setCurrentStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 mb-4 text-sm font-medium" style={{ color: "#6b5b8a" }}>
          <span>✨</span>
          <span>ИИ-помощник для учителей иностранных языков</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: "#3d2b5e" }}>
          Конструктор промптов
        </h1>
        <p className="text-lg max-w-2xl mx-auto" style={{ color: "#6b5b8a" }}>
          Создавайте экспертные промпты для планирования уроков по аутентичным материалам
        </p>
      </div>

      {/* Tips banner */}
      <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 mb-8 border border-purple-100">
        <p className="text-center text-sm font-semibold mb-3" style={{ color: "#3d2b5e" }}>
          💡 Несколько нюансов по использованию ИИ
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: "🤖", text: "Лучший бесплатный ИИ — DeepSeek" },
            { icon: "🌍", text: "Пишите промпт на языке, на котором хотите получить ответ" },
            { icon: "🔄", text: "Уточняйте и докручивайте результат после первой попытки" },
            { icon: "✅", text: "Обязательно укажите возраст, уровень, язык и цель урока" },
          ].map((tip, i) => (
            <div key={i} className="bg-white/70 rounded-xl p-3 text-center">
              <div className="text-lg mb-1">{tip.icon}</div>
              <p className="text-xs" style={{ color: "#5a4a7a" }}>{tip.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Step indicator */}
      <StepIndicator steps={STEPS} currentStep={currentStep} />

      {/* Step content */}
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-lg border border-purple-100 p-6 md:p-8 mt-6">
        {currentStep === 1 && (
          <Step1BasicInfo formData={formData} updateFormData={updateFormData} onNext={goNext} />
        )}
        {currentStep === 2 && (
          <Step2PromptType formData={formData} updateFormData={updateFormData} onNext={goNext} onPrev={goPrev} />
        )}
        {currentStep === 3 && (
          <Step3Options formData={formData} updateFormData={updateFormData} onNext={goNext} onPrev={goPrev} />
        )}
        {currentStep === 4 && (
          <Step4Result formData={formData} onReset={reset} onPrev={goPrev} />
        )}
      </div>
    </div>
  );
}
