interface Step {
  id: number;
  label: string;
}

interface Props {
  steps: Step[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: Props) {
  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                step.id < currentStep
                  ? "text-white shadow-md"
                  : step.id === currentStep
                  ? "text-white shadow-lg scale-110"
                  : "bg-white/60 border-2 border-purple-200"
              }`}
              style={
                step.id < currentStep
                  ? { background: "#8b6baa" }
                  : step.id === currentStep
                  ? { background: "linear-gradient(135deg, #7c5cbf, #9b6dd1)" }
                  : { color: "#9b8ab0" }
              }
            >
              {step.id < currentStep ? "✓" : step.id}
            </div>
            <span
              className={`text-xs mt-1 font-medium hidden md:block max-w-[90px] text-center leading-tight ${
                step.id === currentStep ? "font-bold" : ""
              }`}
              style={{ color: step.id === currentStep ? "#3d2b5e" : "#9b8ab0" }}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className="h-0.5 w-12 md:w-20 mx-1 transition-all duration-300"
              style={{
                background: step.id < currentStep ? "#8b6baa" : "#d8c8e8",
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
