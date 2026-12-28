interface ChoicesProps<Value extends string> {
  name: string;
  legend: string;
  hint?: string;
  labels: Partial<Record<Value, string>>;
  values: Value[];
  selected: Value;
  onSelect: (value: Value) => void;
}

export default function Choices<Value extends string>({ name, legend, hint, labels, values, selected, onSelect }: ChoicesProps<Value>) {
  return (
    <fieldset aria-describedby={hint && `${name}-hint`}>
      <legend>{legend}</legend>
      {hint && <p id={`${name}-hint`} className="hint">{hint}</p>}
      <div className="choices">
        {values.map((value) => (
          <label key={value} className="choice">
            <input type="radio" name={name} value={value} checked={selected === value} onChange={() => onSelect(value)} />
            {labels[value]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
