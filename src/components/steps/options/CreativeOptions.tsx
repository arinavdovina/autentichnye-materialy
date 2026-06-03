import { FormData } from "../../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const creativeTypes = [
  { value: "roleplay_situation", label: "🎭 Коммуникативная ситуация / ролевая игра", desc: "Персонализированная под жизнь учеников" },
  { value: "would_you_rather", label: "🤔 Would you rather / This or that", desc: "Дихотомичные вопросы по теме для дискуссии" },
  { value: "creative_writing", label: "✍️ Идеи для творческих письменных заданий", desc: "Нестандартные форматы письма" },
  { value: "multi_topic", label: "🔗 Задания, объединяющие несколько тем", desc: "Интеграция ранее изученного с новой темой" },
  { value: "magic_pill", label: "💊 «Волшебная таблетка» / fantasy scenario", desc: "Воображаемые сценарии, связанные с темой" },
  { value: "abc_theme", label: "🔤 Алфавит темы (ABC challenge)", desc: "Подобрать слово/фразу по теме на каждую букву алфавита" },
  { value: "kwl_chart", label: "📊 KWL-таблица / активация знаний", desc: "Что знаю / хочу узнать / узнал(а)" },
  { value: "venn_diagram", label: "⭕ Диаграмма Венна", desc: "Найти пересечения между двумя связанными темами" },
  { value: "exam_creative", label: "📝 Нестандартное задание в экзаменационном духе", desc: "С творческим углом: story, speech, proposal" },
  { value: "personalised_real", label: "🌍 Задание, связанное с реальной жизнью учеников", desc: "Актуальный контекст, личный опыт, реальная коммуникация" },
];

export default function CreativeOptions({ formData, updateFormData }: Props) {
  return (
    <div className="space-y-5">
      <div className="bg-lime-50 rounded-xl p-3 border border-lime-100">
        <p className="text-xs font-semibold mb-1" style={{ color: "#2a4b0a" }}>✨ Что будет в промпте:</p>
        <p className="text-xs" style={{ color: "#4a6b2a" }}>
          ИИ сгенерирует нестандартные, творческие задания, адаптированные под возраст и интересы ваших учеников.
          Такие задания вовлекают мышление, а не просто воспроизведение идей из АМ.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Тип креативного задания *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {creativeTypes.map((ct) => (
            <button
              key={ct.value}
              onClick={() => updateFormData({ creativeTaskType: ct.value })}
              className={`text-left p-3 rounded-xl text-sm border-2 transition-all ${
                formData.creativeTaskType === ct.value
                  ? "border-transparent shadow-md"
                  : "bg-white/60 border-lime-200 hover:bg-lime-50"
              }`}
              style={
                formData.creativeTaskType === ct.value
                  ? { background: "linear-gradient(135deg, #e8ffd8, #d0f0b8)", borderColor: "#4a9b1a", color: "#0a2a0a" }
                  : { color: "#2a4a1a" }
              }
            >
              <p className="font-semibold text-xs">{ct.label}</p>
              <p className="text-xs mt-0.5 opacity-70">{ct.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
