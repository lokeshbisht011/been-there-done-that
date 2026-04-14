export default function ProgressIndicator({ step }) {
  const steps = ["Username", "Profile", "Done"];

  return (
    <div className="mb-10 flex items-center justify-between">
      {steps.map((label, i) => (
        <div key={label} className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full ${
              i <= step ? "bg-brand" : "bg-muted"
            }`}
          />
          <span
            className={`text-xs ${
              i <= step ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}
