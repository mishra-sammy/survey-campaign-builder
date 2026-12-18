import { useBuilder } from '../../context/BuilderContext';
import { makeOption, newId } from '../../data/defaultState';
import { Group, SelectField, TextField, ToggleField } from '../ui/Fields';

export default function QuestionEditor({ index }) {
  const { state, update } = useBuilder();
  const questions = state.content.questions;
  const q = questions[index];
  const base = `content.questions.${index}`;

  const addOption = () =>
    update(`${base}.options`, (opts) => [...opts, makeOption(`Option ${opts.length + 1}`)]);

  const removeOption = (id) => {
    if (q.options.length <= 2) return; // minimum 2 options
    update(`${base}.options`, (opts) => opts.filter((o) => o.id !== id));
    update(`${base}.logic`, (l) => l.filter((r) => r.optionId !== id));
  };

  const addCondition = () =>
    update(`${base}.logic`, (l) => [
      ...l,
      {
        id: newId(),
        optionId: q.options[0].id,
        action: 'goto',
        target: index + 1 < questions.length ? index + 1 : 0,
      },
    ]);

  const removeCondition = (id) => update(`${base}.logic`, (l) => l.filter((r) => r.id !== id));

  const optionChoices = q.options.map((o, i) => ({ value: o.id, label: o.text || `Option ${i + 1}` }));
  const targetChoices = questions
    .map((_, i) => ({ value: i, label: `Question ${i + 1}` }))
    .filter((t) => t.value !== index);

  return (
    <div>
      <TextField path={`${base}.title`} label="Question Title" />
      <TextField path={`${base}.subtitle`} label="Subtitle" multiline />

      <Group title={`Options (${q.options.length})`}>
        {q.options.map((opt, i) => (
          <div className="option-row" key={opt.id}>
            <span className="option-index">{i + 1}</span>
            <input
              type="text"
              value={opt.text}
              onChange={(e) => update(`${base}.options.${i}`, (o) => ({ ...o, text: e.target.value }))}
            />
            <button
              type="button"
              className="icon-btn danger"
              onClick={() => removeOption(opt.id)}
              disabled={q.options.length <= 2}
              title={q.options.length <= 2 ? 'Minimum 2 options' : 'Delete option'}
            >
              ✕
            </button>
          </div>
        ))}
        <button type="button" className="btn-outline" onClick={addOption}>
          + Add Option
        </button>
      </Group>

      <ToggleField path={`${base}.allowComments`} label="Additional Comments" />

      <Group title="Logic">
        {q.logic.length === 0 && <p className="muted">No conditions yet.</p>}
        {q.logic.map((rule, i) => (
          <div className="logic-card" key={rule.id}>
            <SelectField path={`${base}.logic.${i}.optionId`} label="If selected" options={optionChoices} />
            <SelectField
              path={`${base}.logic.${i}.action`}
              label="Then"
              options={[
                { value: 'goto', label: 'Go to question' },
                { value: 'thankyou', label: 'Go to Thank You page' },
              ]}
            />
            {rule.action === 'goto' && (
              <SelectField path={`${base}.logic.${i}.target`} label="Target" options={targetChoices} />
            )}
            <button type="button" className="btn-link danger" onClick={() => removeCondition(rule.id)}>
              Remove condition
            </button>
          </div>
        ))}
        <button type="button" className="btn-outline" onClick={addCondition}>
          + Add Condition
        </button>
      </Group>

      <TextField path={`${base}.submitText`} label="Submit Button Text" />
    </div>
  );
}