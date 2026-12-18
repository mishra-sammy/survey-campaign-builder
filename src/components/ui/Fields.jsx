import { getIn, useBuilder } from '../../context/BuilderContext';

export const FONTS = [
  'Inter', 'Poppins', 'Roboto', 'Montserrat', 'Arial',
  'Georgia', 'Times New Roman', 'Courier New', 'Verdana',
];
export const fontOptions = FONTS.map((f) => ({ value: `${f}, sans-serif`, label: f }));
export const weightOptions = [300, 400, 500, 600, 700, 800].map((w) => ({
  value: w,
  label: String(w),
}));

function useField(path) {
  const { state, set } = useBuilder();
  return [getIn(state, path), (v) => set(path, v)];
}

export function Field({ label, children }) {
  return (
    <div className="field">
      {label && <span className="field-label">{label}</span>}
      <div className="field-control">{children}</div>
    </div>
  );
}

export function Section({ title, children, defaultOpen = false }) {
  return (
    <details className="section" open={defaultOpen}>
      <summary>{title}</summary>
      <div className="section-body">{children}</div>
    </details>
  );
}

export function Group({ title, children }) {
  return (
    <div className="group">
      <h5>{title}</h5>
      {children}
    </div>
  );
}

export function TextField({ path, label, multiline, placeholder }) {
  const [value, setValue] = useField(path);
  return (
    <Field label={label}>
      {multiline ? (
        <textarea rows={2} value={value ?? ''} placeholder={placeholder} onChange={(e) => setValue(e.target.value)} />
      ) : (
        <input type="text" value={value ?? ''} placeholder={placeholder} onChange={(e) => setValue(e.target.value)} />
      )}
    </Field>
  );
}

export function NumberField({ path, label, min = 0, max, step = 1, unit }) {
  const [value, setValue] = useField(path);
  return (
    <Field label={label}>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value ?? 0}
        onChange={(e) => setValue(e.target.value === '' ? 0 : Number(e.target.value))}
      />
      {unit && <span className="unit">{unit}</span>}
    </Field>
  );
}

export function RangeField({ path, label, min = 0, max = 1, step = 0.05 }) {
  const [value, setValue] = useField(path);
  return (
    <Field label={label}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value ?? 0}
        onChange={(e) => setValue(Number(e.target.value))}
      />
      <span className="unit">{Number(value).toFixed(2)}</span>
    </Field>
  );
}

export function ColorField({ path, label }) {
  const [value, setValue] = useField(path);
  return (
    <Field label={label}>
      <input type="color" value={value || '#000000'} onChange={(e) => setValue(e.target.value)} />
      <input className="hex" type="text" value={value || ''} onChange={(e) => setValue(e.target.value)} />
    </Field>
  );
}

export function SelectField({ path, label, options }) {
  const [value, setValue] = useField(path);
  return (
    <Field label={label}>
      <select value={value ?? ''} onChange={(e) => setValue(e.target.value)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function ToggleField({ path, label }) {
  const [value, setValue] = useField(path);
  return (
    <Field label={label}>
      <label className="switch">
        <input type="checkbox" checked={!!value} onChange={(e) => setValue(e.target.checked)} />
        <span className="slider" />
      </label>
    </Field>
  );
}

export function Segmented({ path, label, options }) {
  const [value, setValue] = useField(path);
  return (
    <Field label={label}>
      <div className="seg">
        {options.map((o) => (
          <button
            type="button"
            key={o.value}
            className={value === o.value ? 'on' : ''}
            onClick={() => setValue(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </Field>
  );
}

export function StyleToggles({ path, label = 'Font Style' }) {
  const { state, set } = useBuilder();
  const s = getIn(state, path) || {};
  const items = [
    ['bold', 'B'],
    ['italic', 'I'],
    ['underline', 'U'],
  ];
  return (
    <Field label={label}>
      <div className="seg">
        {items.map(([k, l]) => (
          <button
            type="button"
            key={k}
            className={s[k] ? 'on' : ''}
            onClick={() => set(`${path}.${k}`, !s[k])}
            style={{
              fontWeight: k === 'bold' ? 700 : 400,
              fontStyle: k === 'italic' ? 'italic' : 'normal',
              textDecoration: k === 'underline' ? 'underline' : 'none',
            }}
          >
            {l}
          </button>
        ))}
      </div>
    </Field>
  );
}