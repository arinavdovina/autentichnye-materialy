import { FormData } from "../../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const comprehensionTypes = [
  { value: "general", label: "🌐 Общее понимание", desc: "Главная идея, summary, порядок ключевых идей, хэштеги, иллюстрация" },
  { value: "detailed", label: "🔎 Детальное понимание", desc: "Конкретные факты, цифры, имена, цитаты, True/False утверждения" },
  { value: "both", label: "🔍+🔎 Оба уровня", desc: "Сначала общее, потом детальное понимание" },
];

const generalTasks = [
  { value: "main_idea", label: "💡 Выразить главную идею в 1 предложении" },
  { value: "summary_choice", label: "📝 Выбрать правильный пересказ (summary)" },
  { value: "key_ideas_order", label: "🔢 Расставить ключевые идеи по порядку" },
  { value: "message", label: "📣 Определить общий посыл материала" },
  { value: "hashtags", label: "#️⃣ Выбрать хэштеги / ключевые слова" },
  { value: "match_paragraphs", label: "🗂️ Соотнести абзацы и заголовки" },
  { value: "best_image", label: "🖼️ Выбрать лучшую иллюстрацию к АМ" },
  { value: "retell_frames", label: "🎞️ Пересказать по 3–5 кадрам/картинкам" },
];

const detailedTasks = [
  { value: "specific_questions", label: "❓ Ответить на специальные вопросы" },
  { value: "catch_detail", label: "🎯 Уловить конкретную цифру / имя / место" },
  { value: "fill_gaps", label: "✏️ Заполнить пропуски в предложениях" },
  { value: "author_meaning", label: "🤔 Что автор/говорящий подразумевает под фразой" },
  { value: "recall_quotes", label: "💬 Вспомнить детали по цитатам / кадрам" },
  { value: "sequence_events", label: "📅 Расставить события в правильном порядке" },
  { value: "true_false", label: "✅❌ Определить верны или неверны утверждения / факты" },
];

export default function ComprehensionOptions({ formData, updateFormData }: Props) {
  return (
    <div className="space-y-5">
      <div className="bg-sky-50 rounded-xl p-3 border border-sky-100">
        <p className="text-xs font-semibold mb-1" style={{ color: "#1a4a6b" }}>🔍 Что будет в промпте:</p>
        <p className="text-xs" style={{ color: "#2a6a8b" }}>
          ИИ создаст задания для проверки понимания на основе вашего АМ. Включая готовые вопросы, варианты ответов или задания для работы с текстом/аудио.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Уровень проверки понимания *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {comprehensionTypes.map((ct) => (
            <button
              key={ct.value}
              onClick={() => updateFormData({ comprehensionType: ct.value })}
              className={`text-left p-3 rounded-xl text-sm border-2 transition-all ${
                formData.comprehensionType === ct.value
                  ? "border-transparent shadow-md"
                  : "bg-white/60 border-sky-100 hover:bg-sky-50"
              }`}
              style={
                formData.comprehensionType === ct.value
                  ? { background: "linear-gradient(135deg, #ddf0ff, #c0e0ff)", borderColor: "#2a8abf", color: "#0a2a4a" }
                  : { color: "#2a4a6a" }
              }
            >
              <p className="font-semibold text-xs">{ct.label}</p>
              <p className="text-xs mt-0.5 opacity-70">{ct.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {(formData.comprehensionType === "general" || formData.comprehensionType === "both") && (
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
            Задание на общее понимание
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {generalTasks.map((t) => (
              <button
                key={t.value}
                onClick={() => updateFormData({ comprehensionTask: t.value })}
                className={`text-left px-3 py-2 rounded-xl text-xs border-2 transition-all ${
                  formData.comprehensionTask === t.value
                    ? "border-transparent shadow-md"
                    : "bg-white/60 border-sky-100 hover:bg-sky-50"
                }`}
                style={
                  formData.comprehensionTask === t.value
                    ? { background: "linear-gradient(135deg, #ddf0ff, #c0e0ff)", borderColor: "#2a8abf", color: "#0a2a4a" }
                    : { color: "#2a4a6a" }
                }
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {(formData.comprehensionType === "detailed" || formData.comprehensionType === "both") && (
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
            Задание на детальное понимание
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {detailedTasks.map((t) => (
              <button
                key={t.value}
                onClick={() => updateFormData({ comprehensionTask: formData.comprehensionType === "both" ? t.value + "_detailed" : t.value })}
                className={`text-left px-3 py-2 rounded-xl text-xs border-2 transition-all ${
                  formData.comprehensionTask === t.value || formData.comprehensionTask === t.value + "_detailed"
                    ? "border-transparent shadow-md"
                    : "bg-white/60 border-sky-100 hover:bg-sky-50"
                }`}
                style={
                  formData.comprehensionTask === t.value || formData.comprehensionTask === t.value + "_detailed"
                    ? { background: "linear-gradient(135deg, #ddf0ff, #c0e0ff)", borderColor: "#2a8abf", color: "#0a2a4a" }
                    : { color: "#2a4a6a" }
                }
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
