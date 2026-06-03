import { FormData } from "../../types/formTypes";
import LessonPlanOptions from "./options/LessonPlanOptions";
import WarmupOptions from "./options/WarmupOptions";
import ComprehensionOptions from "./options/ComprehensionOptions";
import LanguageWorkOptions from "./options/LanguageWorkOptions";
import ProductiveOptions from "./options/ProductiveOptions";
import DiscussionOptions from "./options/DiscussionOptions";
import CreativeOptions from "./options/CreativeOptions";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Step3Options({ formData, updateFormData, onNext, onPrev }: Props) {
  const renderOptions = () => {
    switch (formData.promptCategory) {
      case "lesson_plan":
        return <LessonPlanOptions formData={formData} updateFormData={updateFormData} />;
      case "warmup":
        return <WarmupOptions formData={formData} updateFormData={updateFormData} />;
      case "comprehension":
        return <ComprehensionOptions formData={formData} updateFormData={updateFormData} />;
      case "language_work":
        return <LanguageWorkOptions formData={formData} updateFormData={updateFormData} />;
      case "productive":
        return <ProductiveOptions formData={formData} updateFormData={updateFormData} />;
      case "discussion":
        return <DiscussionOptions formData={formData} updateFormData={updateFormData} />;
      case "creative":
        return <CreativeOptions formData={formData} updateFormData={updateFormData} />;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-1" style={{ color: "#3d2b5e" }}>
          Шаг 3: Детали задания
        </h2>
        <p className="text-sm" style={{ color: "#7a6a9a" }}>
          Уточните параметры, чтобы промпт получился максимально точным
        </p>
      </div>

      {renderOptions()}

      {/* Example task */}
      <div className="mt-5">
        <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
          📌 Пример готового задания <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(необязательно, но очень помогает)</span>
        </label>
        <textarea
          placeholder="Вставьте пример задания, которое вам понравилось — ИИ сделает похожее под вашу тему и учеников..."
          value={formData.exampleTask}
          onChange={(e) => updateFormData({ exampleTask: e.target.value })}
          rows={2}
          className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80 resize-none"
          style={{ color: "#3d2b5e" }}
        />
      </div>

      {/* Additional notes */}
      <div className="mt-4">
        <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
          💡 Дополнительные пожелания <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(необязательно)</span>
        </label>
        <textarea
          placeholder="Добавьте любые уточнения: стиль заданий, особенности группы, что хотите включить или исключить..."
          value={formData.additionalNotes}
          onChange={(e) => updateFormData({ additionalNotes: e.target.value })}
          rows={2}
          className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80 resize-none"
          style={{ color: "#3d2b5e" }}
        />
      </div>

      <div className="mt-8 flex justify-between">
        <button
          onClick={onPrev}
          className="px-6 py-3 rounded-2xl font-semibold text-sm border-2 border-purple-200 hover:bg-purple-50 transition-all"
          style={{ color: "#6b5b8a" }}
        >
          ← Назад
        </button>
        <button
          onClick={onNext}
          className="px-8 py-3 rounded-2xl font-semibold text-sm text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-100 transition-all"
          style={{ background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)" }}
        >
          Сгенерировать промпт ✨
        </button>
      </div>
    </div>
  );
}
