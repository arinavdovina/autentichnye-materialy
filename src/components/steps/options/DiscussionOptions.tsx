import { FormData } from "../../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const discussionStyles = [
  { value: "open_questions", label: "❓ Открытые вопросы для обсуждения", desc: "По теме АМ, личный опыт, мнения" },
  { value: "controversial", label: "⚡ Противоречивые утверждения", desc: "Provocative statements для agree/disagree" },
  { value: "debate_positions", label: "⚖️ Позиции для дебатов", desc: "Pro/con аргументы по теме" },
  { value: "personal_opinion", label: "💭 Личные мнения / личный опыт", desc: "Вопросы с переносом на жизнь учеников" },
  { value: "critical_thinking", label: "🧠 Критическое мышление", desc: "Анализ, выводы, рефлексия по теме АМ" },
];

const tones = [
  { value: "formal", label: "👔 Формальный" },
  { value: "informal", label: "😊 Неформальный" },
  { value: "humorous", label: "😄 С юмором" },
  { value: "provocative", label: "🔥 Провокационный" },
];

export default function DiscussionOptions({ formData, updateFormData }: Props) {
  return (
    <div className="space-y-5">
      <div className="bg-fuchsia-50 rounded-xl p-3 border border-fuchsia-100">
        <p className="text-xs font-semibold mb-1" style={{ color: "#5a1a6b" }}>💬 Что будет в промпте:</p>
        <p className="text-xs" style={{ color: "#7a3a8b" }}>
          ИИ создаст готовые вопросы или утверждения для дискуссии, связанные с темой АМ.
          Они будут адаптированы под возраст и уровень ваших учеников.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Тип дискуссионного задания *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {discussionStyles.map((ds) => (
            <button
              key={ds.value}
              onClick={() => updateFormData({ discussionStyle: ds.value })}
              className={`text-left p-3 rounded-xl text-sm border-2 transition-all ${
                formData.discussionStyle === ds.value
                  ? "border-transparent shadow-md"
                  : "bg-white/60 border-fuchsia-100 hover:bg-fuchsia-50"
              }`}
              style={
                formData.discussionStyle === ds.value
                  ? { background: "linear-gradient(135deg, #f8ddff, #eec0f8)", borderColor: "#9b1abf", color: "#2a0a4a" }
                  : { color: "#4a2a6a" }
              }
            >
              <p className="font-semibold text-xs">{ds.label}</p>
              <p className="text-xs mt-0.5 opacity-70">{ds.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Тон / стиль вопросов
        </label>
        <div className="flex flex-wrap gap-2">
          {tones.map((t) => (
            <button
              key={t.value}
              onClick={() => updateFormData({ discussionTone: t.value })}
              className={`px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all ${
                formData.discussionTone === t.value
                  ? "border-transparent text-white shadow-md"
                  : "bg-white/60 border-fuchsia-100 hover:bg-fuchsia-50"
              }`}
              style={
                formData.discussionTone === t.value
                  ? { background: "linear-gradient(135deg, #9b1abf, #bf3adf)" }
                  : { color: "#6b4a8a" }
              }
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
