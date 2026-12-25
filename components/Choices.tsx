interface ChoicesProps<Value extends string> {
  name: string;
  legend: string;
  hint?: string;
  labels: Record<Value, string>;
  values: Value[];
  selected: Value;
  onSelect: (value: Value) => void;
}

export default function Choices<Value extends string>({ name, legend, hint, labels, values, selected, onSelect }: ChoicesProps<Value>) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      {hint && <p className="hint">{hint}</p>}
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
