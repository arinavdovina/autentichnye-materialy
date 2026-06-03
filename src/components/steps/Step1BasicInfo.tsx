import { FormData } from "../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
  onNext: () => void;
}

const levels = ["A1", "A2", "B1", "B1+", "B2", "C1", "C2"];
const durations = ["30", "45", "60", "90", "120"];
const materialTypes = [
  { value: "video", label: "📹 Видео / влог" },
  { value: "podcast", label: "🎙️ Подкаст / аудио" },
  { value: "article", label: "📰 Статья / текст" },
  { value: "social", label: "📱 Пост в соцсетях" },
  { value: "interview", label: "🎤 Интервью" },
  { value: "ad", label: "📣 Реклама / ролик" },
];

export default function Step1BasicInfo({ formData, updateFormData, onNext }: Props) {
  const isValid =
    formData.studentAge.trim() &&
    formData.level &&
    formData.targetLanguage.trim() &&
    formData.topic.trim() &&
    formData.lessonGoal.trim();

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-1" style={{ color: "#3d2b5e" }}>
          Шаг 1: Базовая информация об уроке
        </h2>
        <p className="text-sm" style={{ color: "#7a6a9a" }}>
          Эти данные будут встроены в каждый промпт — чем точнее, тем лучше результат
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Age */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
            👤 Возраст учеников *
          </label>
          <input
            type="text"
            placeholder="например: 14–16 лет, взрослые 25–40"
            value={formData.studentAge}
            onChange={(e) => updateFormData({ studentAge: e.target.value })}
            className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80"
            style={{ color: "#3d2b5e" }}
          />
        </div>

        {/* Level */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
            📊 Уровень владения языком *
          </label>
          <div className="flex flex-wrap gap-2">
            {levels.map((l) => (
              <button
                key={l}
                onClick={() => updateFormData({ level: l })}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border ${
                  formData.level === l
                    ? "text-white border-transparent shadow-md"
                    : "bg-white/70 border-purple-200 hover:bg-purple-50"
                }`}
                style={
                  formData.level === l
                    ? { background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)", color: "white" }
                    : { color: "#6b5b8a" }
                }
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        {/* Language */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
            🌍 Изучаемый язык *
          </label>
          <input
            type="text"
            placeholder="например: английский, испанский"
            value={formData.targetLanguage}
            onChange={(e) => updateFormData({ targetLanguage: e.target.value })}
            className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80"
            style={{ color: "#3d2b5e" }}
          />
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
            ⏱️ Продолжительность урока (мин)
          </label>
          <div className="flex gap-2">
            {durations.map((d) => (
              <button
                key={d}
                onClick={() => updateFormData({ lessonDuration: d })}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all border ${
                  formData.lessonDuration === d
                    ? "text-white border-transparent shadow-md"
                    : "bg-white/70 border-purple-200 hover:bg-purple-50"
                }`}
                style={
                  formData.lessonDuration === d
                    ? { background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)" }
                    : { color: "#6b5b8a" }
                }
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        {/* Topic */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
            📚 Тема урока * <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(как можно конкретнее)</span>
          </label>
          <input
            type="text"
            placeholder="например: финансовая грамотность, отношения в соцсетях, экология в городе"
            value={formData.topic}
            onChange={(e) => updateFormData({ topic: e.target.value })}
            className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80"
            style={{ color: "#3d2b5e" }}
          />
        </div>

        {/* Lesson goal */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
            🎯 Цель урока * <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(конкретная, измеримая, ориентированная на ученика)</span>
          </label>
          <textarea
            placeholder="например: к концу урока ученики смогут написать комментарий к посту в соцсети, используя изученную лексику по теме..."
            value={formData.lessonGoal}
            onChange={(e) => updateFormData({ lessonGoal: e.target.value })}
            rows={2}
            className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80 resize-none"
            style={{ color: "#3d2b5e" }}
          />
          <p className="text-xs mt-1" style={{ color: "#9b8ab0" }}>
            Пример: «К концу урока ученики смогут обсудить плюсы и минусы удалённой работы, используя лексику из видео»
          </p>
        </div>

        {/* Target lexis */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
            📝 Целевая лексика <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(необязательно)</span>
          </label>
          <input
            type="text"
            placeholder="например: idioms about money, phrasal verbs of change"
            value={formData.targetLexis}
            onChange={(e) => updateFormData({ targetLexis: e.target.value })}
            className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80"
            style={{ color: "#3d2b5e" }}
          />
        </div>

        {/* Target grammar */}
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: "#4a3a6a" }}>
            🔧 Целевая грамматика <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(необязательно)</span>
          </label>
          <input
            type="text"
            placeholder="например: Present Perfect, conditionals type 2"
            value={formData.targetGrammar}
            onChange={(e) => updateFormData({ targetGrammar: e.target.value })}
            className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80"
            style={{ color: "#3d2b5e" }}
          />
        </div>

        {/* Authentic material */}
        <div className="md:col-span-2">
          <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
            🎬 Аутентичный материал (АМ) <span className="font-normal text-xs" style={{ color: "#9b8ab0" }}>(необязательно, но желательно)</span>
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {materialTypes.map((mt) => (
              <button
                key={mt.value}
                onClick={() => updateFormData({ authenticMaterialType: mt.value })}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                  formData.authenticMaterialType === mt.value
                    ? "text-white border-transparent shadow-md"
                    : "bg-white/70 border-purple-200 hover:bg-purple-50"
                }`}
                style={
                  formData.authenticMaterialType === mt.value
                    ? { background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)" }
                    : { color: "#6b5b8a" }
                }
              >
                {mt.label}
              </button>
            ))}
          </div>
          <textarea
            placeholder="Вставьте скрипт/транскрипт, ссылку, описание материала или название статьи..."
            value={formData.authenticMaterial}
            onChange={(e) => updateFormData({ authenticMaterial: e.target.value })}
            rows={3}
            className="w-full rounded-xl border border-purple-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-300 bg-white/80 resize-none"
            style={{ color: "#3d2b5e" }}
          />
        </div>
      </div>

      {/* Next button */}
      <div className="mt-8 flex justify-end">
        <button
          onClick={onNext}
          disabled={!isValid}
          className={`px-8 py-3 rounded-2xl font-semibold text-sm transition-all ${
            isValid
              ? "text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-100"
              : "opacity-40 cursor-not-allowed text-white"
          }`}
          style={{
            background: isValid
              ? "linear-gradient(135deg, #7c5cbf, #9b6dd1)"
              : "#b0a0c8",
          }}
        >
          Далее: выбрать тип промпта →
        </button>
      </div>
    </div>
  );
}
