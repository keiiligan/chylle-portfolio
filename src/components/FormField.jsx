import Icon from "./Icon";

function FormField({
  id,
  label,
  multiline = false,
  error = "",
  className = "",
  ...rest
}) {
  const errorId = `${id}-error`;
  const fieldClasses = `w-full rounded-xl border-[1.5px] bg-surface px-4 py-3 text-base text-text placeholder:text-text-muted ${
    error ? "border-error" : "border-border"
  }`;

  const fieldProps = {
    id,
    name: id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    ...rest,
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>

      {multiline ? (
        <textarea
          rows={5}
          className={`${fieldClasses} resize-y`}
          {...fieldProps}
        />
      ) : (
        <input className={`min-h-12 ${fieldClasses}`} {...fieldProps} />
      )}

      {error && (
        <p
          id={errorId}
          className="flex items-center gap-1.5 text-sm text-error"
        >
          <Icon name="alert" className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
