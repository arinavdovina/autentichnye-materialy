import { FormData } from "../../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const taskTypeOptions = [
  { value: "warmup", label: "🔥 Warm-up / разогрев" },
  { value: "prediction", label: "🔮 Предсказание содержания АМ" },
  { value: "vocabulary_pre", label: "📖 Снятие языковых трудностей" },
  { value: "comprehension_general", label: "🔍 Общее понимание АМ" },
  { value: "comprehension_detailed", label: "🔎 Детальное понимание АМ" },
  { value: "vocabulary_work", label: "🧩 Работа с новой лексикой" },
  { value: "grammar_noticing", label: "👁️ Noticing грамматики" },
  { value: "controlled_practice", label: "⚙️ Контролируемая отработка" },
  { value: "speaking_task", label: "🗣️ Говорение / дискуссия" },
  { value: "writing_task", label: "✍️ Письмо / продуктивное задание" },
  { value: "roleplay", label: "🎭 Ролевая игра / коммуникативная ситуация" },
];

export default function LessonPlanOptions({ formData, updateFormData }: Props) {
  const toggle = (v: string) => {
    const current = formData.lessonPlanTaskTypes;
    if (current.includes(v)) {
      updateFormData({ lessonPlanTaskTypes: current.filter((x) => x !== v) });
    } else {
      updateFormData({ lessonPlanTaskTypes: [...current, v] });
    }
  };

  return (
    <div>
      <div className="bg-violet-50 rounded-xl p-3 mb-4 border border-violet-100">
        <p className="text-xs font-semibold mb-1" style={{ color: "#4a3a6a" }}>📋 Что будет в промпте:</p>
        <p className="text-xs" style={{ color: "#6b5b8a" }}>
          ИИ составит полный план урока на {formData.lessonDuration} минут на основе вашего аутентичного материала.
          Выберите этапы и типы заданий, которые хотите включить в урок.
        </p>
      </div>

      <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
        Выберите этапы / типы заданий для плана <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(выберите несколько)</span>
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {taskTypeOptions.map((opt) => {
          const selected = formData.lessonPlanTaskTypes.includes(opt.value);
          return (
            <button
              key={opt.value}
              onClick={() => toggle(opt.value)}
              className={`text-left px-3 py-2 rounded-xl text-sm border-2 transition-all ${
                selected ? "border-transparent shadow-md" : "bg-white/60 border-purple-100 hover:bg-purple-50"
              }`}
              style={
                selected
                  ? { background: "linear-gradient(135deg, #ede0ff, #dfd0f8)", borderColor: "#8b6baa", color: "#3d2b5e" }
                  : { color: "#5a4a7a" }
              }
            >
              <span className="flex items-center gap-2">
                {selected && <span className="text-purple-600 font-bold">✓</span>}
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
