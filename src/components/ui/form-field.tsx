import { useId } from "react";

type BaseProps = { label: string; hint?: string; error?: string; required?: boolean; id?: string };
type TextFieldProps = BaseProps & {
  name: string;
  type?: "text" | "email" | "search";
  placeholder?: string;
  defaultValue?: string;
  disabled?: boolean;
};
export function TextField({
  label,
  hint,
  error,
  required,
  id,
  name,
  type = "text",
  placeholder,
  defaultValue,
  disabled,
}: TextFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  return (
    <div className="form-field">
      <label htmlFor={fieldId}>
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={fieldId}
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
      />
      {hint ? (
        <span className="form-field__hint" id={hintId}>
          {hint}
        </span>
      ) : null}
      {error ? (
        <span className="form-field__error" id={errorId}>
          {error}
        </span>
      ) : null}
    </div>
  );
}

type SelectFieldProps = BaseProps & {
  name: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  disabled?: boolean;
};
export function SelectField({
  label,
  hint,
  error,
  required,
  id,
  name,
  options,
  defaultValue,
  disabled,
}: SelectFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  return (
    <div className="form-field">
      <label htmlFor={fieldId}>
        {label}
        {required ? " *" : ""}
      </label>
      <select
        id={fieldId}
        name={name}
        defaultValue={defaultValue}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? (
        <span className="form-field__hint" id={hintId}>
          {hint}
        </span>
      ) : null}
      {error ? (
        <span className="form-field__error" id={errorId}>
          {error}
        </span>
      ) : null}
    </div>
  );
}

type CheckboxFieldProps = {
  label: string;
  name: string;
  defaultChecked?: boolean;
  disabled?: boolean;
};
export function CheckboxField({ label, name, defaultChecked, disabled }: CheckboxFieldProps) {
  return (
    <label className="checkbox-field">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} disabled={disabled} />{" "}
      <span>{label}</span>
    </label>
  );
}

type TextAreaFieldProps = BaseProps & {
  name: string;
  rows?: number;
  defaultValue?: string;
  disabled?: boolean;
};
export function TextAreaField({
  label,
  hint,
  error,
  required,
  id,
  name,
  rows = 4,
  defaultValue,
  disabled,
}: TextAreaFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  return (
    <div className="form-field">
      <label htmlFor={fieldId}>
        {label}
        {required ? " *" : ""}
      </label>
      <textarea
        id={fieldId}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        required={required}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
      />
      {hint ? (
        <span className="form-field__hint" id={hintId}>
          {hint}
        </span>
      ) : null}
      {error ? (
        <span className="form-field__error" id={errorId}>
          {error}
        </span>
      ) : null}
    </div>
  );
}
