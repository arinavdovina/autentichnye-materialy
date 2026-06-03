import { useState } from "react";
import { FormData } from "../../types/formTypes";
import { generatePrompt } from "../../utils/generatePrompt";

interface Props {
  formData: FormData;
  onReset: () => void;
  onPrev: () => void;
}

const categoryLabels: Record<string, { icon: string; label: string; color: string }> = {
  lesson_plan: { icon: "📋", label: "План урока с идеями заданий", color: "#7c5cbf" },
  warmup: { icon: "🔥", label: "Тематический warm-up / разогрев", color: "#d4920a" },
  comprehension: { icon: "🔍", label: "Проверка понимания АМ", color: "#1a8abf" },
  language_work: { icon: "🧩", label: "Работа с языковым материалом", color: "#1a9b6a" },
  productive: { icon: "🚀", label: "Основное задание (продуктивная деятельность)", color: "#bf2a6a" },
  discussion: { icon: "💬", label: "Вопросы для обсуждения / дебаты", color: "#9b1abf" },
  creative: { icon: "✨", label: "Идеи для креативных заданий", color: "#4a9b1a" },
};

export default function Step4Result({ formData, onReset, onPrev }: Props) {
  const [copied, setCopied] = useState(false);
  const prompt = generatePrompt(formData);
  const cat = categoryLabels[formData.promptCategory] || { icon: "📝", label: "Промпт", color: "#7c5cbf" };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // fallback
      const el = document.createElement("textarea");
      el.value = prompt;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-1" style={{ color: "#3d2b5e" }}>
          ✨ Ваш готовый промпт
        </h2>
        <p className="text-sm" style={{ color: "#7a6a9a" }}>
          Скопируйте промпт и вставьте в DeepSeek, ChatGPT или другой ИИ-ассистент
        </p>
      </div>

      {/* Category badge */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xl">{cat.icon}</span>
        <span
          className="text-sm font-semibold px-3 py-1 rounded-full"
          style={{ background: cat.color + "20", color: cat.color }}
        >
          {cat.label}
        </span>
      </div>

      {/* Summary chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {[
          { label: formData.studentAge, icon: "👤" },
          { label: formData.level, icon: "📊" },
          { label: formData.targetLanguage, icon: "🌍" },
          { label: `${formData.lessonDuration} мин`, icon: "⏱️" },
        ]
          .filter((c) => c.label)
          .map((c, i) => (
            <span
              key={i}
              className="text-xs px-3 py-1 rounded-full font-medium"
              style={{ background: "#f0e8ff", color: "#5a3a8a" }}
            >
              {c.icon} {c.label}
            </span>
          ))}
      </div>

      {/* Tips */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-5">
        <p className="text-xs font-semibold mb-2" style={{ color: "#6b4a1a" }}>💡 Советы по использованию промпта:</p>
        <ul className="text-xs space-y-1" style={{ color: "#8b6a3a" }}>
          <li>• Пишите промпт на том языке, на котором хотите получить ответ</li>
          <li>• После первого ответа уточняйте: «переделай», «добавь», «убери», «сделай проще/сложнее»</li>
          <li>• Если есть готовый пример задания — вставьте его в конец промпта с просьбой сделать похожее</li>
          <li>• Лучший бесплатный ИИ для таких задач — <strong>DeepSeek</strong></li>
        </ul>
      </div>

      {/* Prompt text box */}
      <div className="relative">
        <div
          className="w-full rounded-2xl border-2 border-purple-200 p-5 text-sm leading-relaxed font-mono whitespace-pre-wrap overflow-auto max-h-96"
          style={{ background: "#faf8ff", color: "#2d1b4e", fontSize: "13px" }}
        >
          {prompt}
        </div>

        {/* Copy button overlaid */}
        <button
          onClick={handleCopy}
          className={`absolute top-3 right-3 px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-md ${
            copied ? "bg-green-500 text-white" : "text-white hover:scale-105"
          }`}
          style={
            copied
              ? {}
              : { background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)" }
          }
        >
          {copied ? "✓ Скопировано!" : "📋 Копировать"}
        </button>
      </div>

      {/* Action buttons */}
      <div className="mt-6 flex flex-wrap gap-3 justify-between items-center">
        <button
          onClick={onPrev}
          className="px-6 py-3 rounded-2xl font-semibold text-sm border-2 border-purple-200 hover:bg-purple-50 transition-all"
          style={{ color: "#6b5b8a" }}
        >
          ← Изменить детали
        </button>

        <div className="flex gap-3">
          <button
            onClick={handleCopy}
            className={`px-6 py-3 rounded-2xl font-semibold text-sm text-white transition-all shadow-lg hover:shadow-xl hover:scale-105 ${
              copied ? "bg-green-500" : ""
            }`}
            style={copied ? {} : { background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)" }}
          >
            {copied ? "✓ Скопировано!" : "📋 Копировать промпт"}
          </button>
          <button
            onClick={onReset}
            className="px-6 py-3 rounded-2xl font-semibold text-sm border-2 border-purple-300 hover:bg-purple-50 transition-all"
            style={{ color: "#7c5cbf" }}
          >
            🔄 Новый промпт
          </button>
        </div>
      </div>

      {/* AI suggestions */}
      <div className="mt-8 bg-purple-50/60 rounded-2xl p-5 border border-purple-100">
        <p className="text-sm font-bold mb-3" style={{ color: "#3d2b5e" }}>
          🔄 Как доработать результат после первого запроса:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {[
            "«Сделай задание проще — ученики уровня A2»",
            "«Добавь больше примеров и вариантов ответов»",
            "«Сократи до 5 минут — нужен быстрый разогрев»",
            "«Сделай более игровым и неформальным»",
            "«Добавь опорные фразы для говорения»",
            "«Переформатируй как задание в экзаменационном стиле»",
            "«Сделай вариант для работы в парах»",
            "«Добавь рефлексию в конце задания»",
          ].map((suggestion, i) => (
            <div
              key={i}
              className="text-xs px-3 py-2 rounded-xl italic"
              style={{ background: "white", color: "#5a4a7a", border: "1px solid #d8c8e8" }}
            >
              {suggestion}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
