import { FormData, PromptCategory } from "../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const promptTypes: {
  id: PromptCategory;
  icon: string;
  title: string;
  subtitle: string;
  stage: string;
  color: string;
  colorBorder: string;
}[] = [
  {
    id: "lesson_plan",
    icon: "📋",
    title: "План урока с идеями заданий",
    subtitle: "Полный план урока от разогрева до основного задания",
    stage: "Весь урок",
    color: "from-violet-100 to-purple-100",
    colorBorder: "border-violet-300",
  },
  {
    id: "warmup",
    icon: "🔥",
    title: "Тематический warm-up / разогрев",
    subtitle: "Подготовительный этап: активация знаний, предсказание содержания АМ",
    stage: "Этап 1",
    color: "from-amber-50 to-orange-100",
    colorBorder: "border-amber-200",
  },
  {
    id: "comprehension",
    icon: "🔍",
    title: "Проверка понимания АМ",
    subtitle: "Общее и детальное понимание: вопросы, задания на текст",
    stage: "Этап 2",
    color: "from-sky-50 to-blue-100",
    colorBorder: "border-sky-200",
  },
  {
    id: "language_work",
    icon: "🧩",
    title: "Работа с языковым материалом",
    subtitle: "Лексика и грамматика: работа с новым материалом, noticing, контролируемая отработка",
    stage: "Этап 2",
    color: "from-emerald-50 to-teal-100",
    colorBorder: "border-emerald-200",
  },
  {
    id: "productive",
    icon: "🚀",
    title: "Основное задание (продуктивная деятельность)",
    subtitle: "Говорение или письмо: связано с целью урока и АМ",
    stage: "Этап 3",
    color: "from-rose-50 to-pink-100",
    colorBorder: "border-rose-200",
  },
  {
    id: "discussion",
    icon: "💬",
    title: "Вопросы для обсуждения / дебаты",
    subtitle: "Противоречивые утверждения, личные мнения, ролевые дискуссии",
    stage: "Этап 2–3",
    color: "from-fuchsia-50 to-purple-100",
    colorBorder: "border-fuchsia-200",
  },
  {
    id: "creative",
    icon: "✨",
    title: "Идеи для креативных заданий",
    subtitle: "Нестандартные форматы: ролевые игры, коммуникативные ситуации, would-you-rather",
    stage: "Любой",
    color: "from-lime-50 to-green-100",
    colorBorder: "border-lime-200",
  },
];

export default function Step2PromptType({ formData, updateFormData, onNext, onPrev }: Props) {
  const isValid = !!formData.promptCategory;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-1" style={{ color: "#3d2b5e" }}>
          Шаг 2: Выберите тип промпта
        </h2>
        <p className="text-sm" style={{ color: "#7a6a9a" }}>
          Что вы хотите получить от ИИ? Выберите один тип задания.
        </p>
      </div>

      {/* Lesson structure reminder */}
      <div className="bg-purple-50/80 rounded-2xl p-4 mb-6 border border-purple-100">
        <p className="text-xs font-semibold mb-2" style={{ color: "#5a4a7a" }}>📐 Логика урока по аутентике:</p>
        <div className="flex flex-wrap gap-3">
          {[
            { n: "1", label: "Подготовительный этап", desc: "разогрев, активация, предсказание, снятие трудностей" },
            { n: "2", label: "Работа с источником", desc: "понимание АМ, лексика, грамматика, noticing" },
            { n: "3", label: "Основное задание", desc: "продуктивная деятельность — говорение или письмо" },
          ].map((s) => (
            <div key={s.n} className="flex items-start gap-2 flex-1 min-w-[200px]">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5"
                style={{ background: "#7c5cbf" }}
              >
                {s.n}
              </div>
              <div>
                <p className="text-xs font-semibold" style={{ color: "#4a3a6a" }}>{s.label}</p>
                <p className="text-xs" style={{ color: "#7a6a9a" }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {promptTypes.map((pt) => (
          <button
            key={pt.id}
            onClick={() => updateFormData({ promptCategory: pt.id })}
            className={`text-left p-4 rounded-2xl border-2 transition-all hover:scale-[1.02] active:scale-100 ${
              formData.promptCategory === pt.id
                ? "border-purple-400 shadow-lg shadow-purple-100"
                : `bg-gradient-to-br ${pt.color} ${pt.colorBorder} hover:shadow-md`
            }`}
            style={
              formData.promptCategory === pt.id
                ? { background: "linear-gradient(135deg, #f0e8ff, #e8d8ff)", borderColor: "#8b6baa" }
                : {}
            }
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{pt.icon}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-sm font-bold" style={{ color: "#3d2b5e" }}>{pt.title}</span>
                  <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: "#e8d8f8", color: "#6b4a9a" }}
                  >
                    {pt.stage}
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: "#6b5b8a" }}>{pt.subtitle}</p>
              </div>
              {formData.promptCategory === pt.id && (
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0"
                  style={{ background: "#7c5cbf" }}
                >
                  ✓
                </div>
              )}
            </div>
          </button>
        ))}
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
          disabled={!isValid}
          className={`px-8 py-3 rounded-2xl font-semibold text-sm transition-all ${
            isValid
              ? "text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-100"
              : "opacity-40 cursor-not-allowed text-white"
          }`}
          style={{
            background: isValid ? "linear-gradient(135deg, #7c5cbf, #9b6dd1)" : "#b0a0c8",
          }}
        >
          Далее: детали задания →
        </button>
      </div>
    </div>
  );
}
