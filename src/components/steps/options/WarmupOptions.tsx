import { FormData } from "../../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const warmupTypes = [
  { value: "thematic_discussion", label: "💬 Тематическая дискуссия / личный опыт", desc: "Would you rather, this or that, личные вопросы по теме" },
  { value: "prediction", label: "🔮 Предсказание содержания АМ", desc: "По ключевым словам, картинкам, заголовку, скриншоту" },
  { value: "activation", label: "🧠 Активация ранее изученного", desc: "Mind map, алфавит темы, KWL-таблица, Venn diagram" },
  { value: "sociocultural", label: "🌍 Закрытие социокультурных пробелов", desc: "Объяснение реалий, концептов, контекста страны изучаемого языка" },
  { value: "vocabulary_pre", label: "📖 Снятие языковых сложностей", desc: "Иллюстрации трудных слов, соотнесение выражений со значением, произношение" },
  { value: "game", label: "🎮 Игровой разогрев", desc: "Warm-up активность с игровым элементом по теме урока" },
];

const warmupStyles = [
  { value: "individual", label: "👤 Индивидуально" },
  { value: "pair", label: "👥 В парах" },
  { value: "group", label: "👨‍👩‍👧 В группе / фронтально" },
];

export default function WarmupOptions({ formData, updateFormData }: Props) {
  return (
    <div className="space-y-5">
      <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
        <p className="text-xs font-semibold mb-1" style={{ color: "#6b4a1a" }}>🔥 Что будет в промпте:</p>
        <p className="text-xs" style={{ color: "#8b6a3a" }}>
          ИИ создаст готовое задание для разогрева, которое активирует фоновые знания учеников, настроит на тему
          и создаст мотивацию к работе с АМ.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Выберите тип разогрева *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {warmupTypes.map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateFormData({ warmupType: opt.value })}
              className={`text-left p-3 rounded-xl text-sm border-2 transition-all ${
                formData.warmupType === opt.value
                  ? "border-transparent shadow-md"
                  : "bg-white/60 border-amber-100 hover:bg-amber-50"
              }`}
              style={
                formData.warmupType === opt.value
                  ? { background: "linear-gradient(135deg, #fff3dd, #ffe8c0)", borderColor: "#d4920a", color: "#3d2b0e" }
                  : { color: "#5a4a2a" }
              }
            >
              <p className="font-semibold">{opt.label}</p>
              <p className="text-xs mt-0.5 opacity-75">{opt.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Формат работы
        </label>
        <div className="flex gap-2">
          {warmupStyles.map((s) => (
            <button
              key={s.value}
              onClick={() => updateFormData({ warmupStyle: s.value })}
              className={`flex-1 py-2 rounded-xl text-sm border-2 font-medium transition-all ${
                formData.warmupStyle === s.value
                  ? "border-transparent text-white shadow-md"
                  : "bg-white/60 border-purple-100 hover:bg-purple-50"
              }`}
              style={
                formData.warmupStyle === s.value
                  ? { background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)" }
                  : { color: "#6b5b8a" }
              }
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
