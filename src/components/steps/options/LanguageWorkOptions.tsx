import { FormData } from "../../../types/formTypes";

interface Props {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const workTypes = [
  { value: "new_material", label: "🆕 Работа с новым языковым материалом", desc: "Объяснение, анализ, введение новой лексики/грамматики" },
  { value: "noticing", label: "👁️ Noticing (подмечание уже изученного)", desc: "Найти в АМ, распределить, заполнить таблицу, подчеркнуть" },
  { value: "controlled", label: "⚙️ Контролируемая отработка", desc: "Упражнения на закрепление: gap-fill, matching, трансформация" },
];

const newMaterialTasks = [
  { value: "pos_form_connotation", label: "🔤 Определить часть речи / форму / коннотацию / регистр" },
  { value: "find_structure", label: "🔍 Найти структуру/выражение и проанализировать контекст" },
  { value: "find_by_definition", label: "📖 Найти выражения по определениям в тексте" },
  { value: "choose_logical", label: "✅ Выбрать наиболее логичный вариант из предложенных" },
];

const noticingTasks = [
  { value: "distribute_vocab", label: "🗂️ Распределить лексику: знакомая / незнакомая / из АМ" },
  { value: "find_grammar_examples", label: "🔎 Найти примеры грамматических структур в тексте" },
  { value: "fill_table", label: "📋 Заполнить таблицу по языковому материалу" },
  { value: "highlight_previous", label: "✏️ Выделить выражения, которые изучали ранее" },
];

const controlledTasks = [
  { value: "complete_rule", label: "📜 Дополнить правило и примеры" },
  { value: "restore_gaps", label: "✏️ Восстановить пропущенное из предложений/отрывков АМ" },
  { value: "paraphrase", label: "🔄 Перефразировать предложение, используя новую лексику/грамматику" },
  { value: "mcq_comprehension", label: "☑️ Задания с вариантами ответов на проверку понимания" },
  { value: "match_synonyms", label: "🔗 Соотнести с синонимами / антонимами / картинками" },
  { value: "word_forms", label: "🏗️ Изменить форму слова / спряжение / время" },
  { value: "retell_fill", label: "📝 Заполнить пересказ текста целевой лексикой или грамматикой" },
  { value: "match_parts", label: "🧩 Соотнести части предложений или словосочетаний" },
  { value: "error_correction", label: "❌ Найти ошибки в целевой лексике / грамматике" },
];

export default function LanguageWorkOptions({ formData, updateFormData }: Props) {
  const getTaskOptions = () => {
    if (formData.languageWorkType === "new_material") return newMaterialTasks;
    if (formData.languageWorkType === "noticing") return noticingTasks;
    if (formData.languageWorkType === "controlled") return controlledTasks;
    return [];
  };

  return (
    <div className="space-y-5">
      <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
        <p className="text-xs font-semibold mb-1" style={{ color: "#1a4b3a" }}>🧩 Что будет в промпте:</p>
        <p className="text-xs" style={{ color: "#2a6b5a" }}>
          ИИ создаст готовое задание для работы с лексикой и/или грамматикой из вашего аутентичного материала.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
          Тип работы с языковым материалом *
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {workTypes.map((wt) => (
            <button
              key={wt.value}
              onClick={() => updateFormData({ languageWorkType: wt.value, languageTask: "" })}
              className={`text-left p-3 rounded-xl text-sm border-2 transition-all ${
                formData.languageWorkType === wt.value
                  ? "border-transparent shadow-md"
                  : "bg-white/60 border-emerald-100 hover:bg-emerald-50"
              }`}
              style={
                formData.languageWorkType === wt.value
                  ? { background: "linear-gradient(135deg, #ddfff0, #c0f0e0)", borderColor: "#1a9b6a", color: "#0a2a1a" }
                  : { color: "#1a4a3a" }
              }
            >
              <p className="font-semibold text-xs">{wt.label}</p>
              <p className="text-xs mt-0.5 opacity-70">{wt.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {formData.languageWorkType && (
        <div>
          <label className="block text-sm font-semibold mb-2" style={{ color: "#4a3a6a" }}>
            Конкретное задание
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {getTaskOptions().map((t) => (
              <button
                key={t.value}
                onClick={() => updateFormData({ languageTask: t.value })}
                className={`text-left px-3 py-2 rounded-xl text-xs border-2 transition-all ${
                  formData.languageTask === t.value
                    ? "border-transparent shadow-md"
                    : "bg-white/60 border-emerald-100 hover:bg-emerald-50"
                }`}
                style={
                  formData.languageTask === t.value
                    ? { background: "linear-gradient(135deg, #ddfff0, #c0f0e0)", borderColor: "#1a9b6a", color: "#0a2a1a" }
                    : { color: "#1a4a3a" }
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
