import { FormData } from "../../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const speakingTasks = [
  { value: "discussion_questions", label: "💬 Вопросы для обсуждения", desc: "Открытые вопросы по теме АМ" },
  { value: "controversial", label: "⚡ Противоречивые утверждения", desc: "Agree/disagree, выразить своё мнение" },
  { value: "ted_talk", label: "🎤 TED-talk / мини-подкаст / презентация", desc: "Подготовить и представить мини-выступление" },
  { value: "dialogue_roleplay", label: "🎭 Диалог / ролевая игра", desc: "Ситуативное общение в паре" },
  { value: "debate", label: "⚖️ Дебаты", desc: "Структурированное обсуждение с аргументами за и против" },
  { value: "describe_images", label: "🖼️ Описать картинки / кадры из АМ", desc: "Устное описание визуального ряда" },
  { value: "wild_card", label: "🃏 Wild card", desc: "Нестандартное/неожиданное задание на говорение" },
];

const writingTasks = [
  { value: "rewrite_genre", label: "✍️ Переписать АМ в другом формате или жанре", desc: "Например: статья → пост в Instagram" },
  { value: "continue_story", label: "📖 Придумать продолжение истории", desc: "Что было дальше? Альтернативная версия" },
  { value: "review_annotation", label: "⭐ Написать отзыв / аннотацию / рекламный пост", desc: "Реакция на АМ в разных жанрах" },
  { value: "write_comment", label: "💬 Написать комментарий", desc: "С заданной эмоцией / лексикой / количеством слов" },
  { value: "exam_task", label: "📝 Задание в экзаменационном формате", desc: "Essay, letter, report и др." },
  { value: "alternative_ending", label: "🔀 Придумать альтернативную концовку", desc: "Как бы закончилась история иначе?" },
  { value: "rewrite_time", label: "⏰ Переделать в прошлое / будущее", desc: "Переместить сюжет во времени" },
  { value: "comic", label: "🎨 Сделать комикс на основе АМ", desc: "Визуальный пересказ" },
];

export default function ProductiveOptions({ formData, updateFormData }: Props) {
  return (
    <div className="space-y-5">
      <div className="bg-rose-50 rounded-xl p-3 border border-rose-100">
        <p className="text-xs font-semibold mb-1" style={{ color: "#6b1a3a" }}>🚀 Что будет в промпте:</p>
        <p className="text-xs" style={{ color: "#8b3a5a" }}>
          ИИ создаст основное задание — продуктивную деятельность, которая является главной целью урока.
          Задание будет персонализировано под ваших учеников и связано с АМ.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Вид деятельности *
        </label>
        <div className="flex gap-3">
          <button
            onClick={() => updateFormData({ productiveMode: "speaking", productiveTask: "" })}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
              formData.productiveMode === "speaking"
                ? "border-transparent text-white shadow-md"
                : "bg-white/60 border-purple-100 hover:bg-purple-50"
            }`}
            style={
              formData.productiveMode === "speaking"
                ? { background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)" }
                : { color: "#6b5b8a" }
            }
          >
            🗣️ Говорение
          </button>
          <button
            onClick={() => updateFormData({ productiveMode: "writing", productiveTask: "" })}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold border-2 transition-all ${
              formData.productiveMode === "writing"
                ? "border-transparent text-white shadow-md"
                : "bg-white/60 border-purple-100 hover:bg-purple-50"
            }`}
            style={
              formData.productiveMode === "writing"
                ? { background: "linear-gradient(135deg, #bf5c7c, #d16d9b)" }
                : { color: "#6b5b8a" }
            }
          >
            ✍️ Письмо
          </button>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Тип задания *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {(formData.productiveMode === "speaking" ? speakingTasks : writingTasks).map((t) => (
            <button
              key={t.value}
              onClick={() => updateFormData({ productiveTask: t.value })}
              className={`text-left p-3 rounded-xl text-sm border-2 transition-all ${
                formData.productiveTask === t.value
                  ? "border-transparent shadow-md"
                  : "bg-white/60 border-rose-100 hover:bg-rose-50"
              }`}
              style={
                formData.productiveTask === t.value
                  ? { background: "linear-gradient(135deg, #ffddee, #f0c0d8)", borderColor: "#bf2a6a", color: "#4a0a2a" }
                  : { color: "#5a2a3a" }
              }
            >
              <p className="font-semibold text-xs">{t.label}</p>
              <p className="text-xs mt-0.5 opacity-70">{t.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
          Формат / объём задания <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(необязательно)</span>
        </label>
        <input
          type="text"
          placeholder="например: 2–3 минуты устно, 80–100 слов письменно, 1 абзац"
          value={formData.productiveFormat}
          onChange={(e) => updateFormData({ productiveFormat: e.target.value })}
          className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80"
          style={{ color: "#3d2b5e" }}
        />
      </div>
    </div>
  );
}
