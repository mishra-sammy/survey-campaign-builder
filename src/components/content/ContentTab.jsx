import { useBuilder } from '../../context/BuilderContext';
import { Field, Section } from '../ui/Fields';
import QuestionEditor from './QuestionEditor';
import ThankYouEditor from './ThankYouEditor';

export default function ContentTab() {
  const { state, setNumPages } = useBuilder();
  const { numPages, questions } = state.content;

  return (
    <>
      <Section title="A. Introduction Page" defaultOpen>
        <Field label="Number of Survey Pages">
          <input
            type="number"
            min={1}
            max={20}
            value={numPages}
            onChange={(e) => setNumPages(e.target.value)}
          />
        </Field>
        <p className="muted">
          Each page is one question. Changing this creates or removes Question sections.
        </p>
      </Section>

      <h3 className="block-title">B. Question Pages</h3>
      {questions.map((q, i) => (
        <Section key={q.id} title={`Question ${i + 1}`} defaultOpen={i === 0}>
          <QuestionEditor index={i} />
        </Section>
      ))}

      <h3 className="block-title">C. Thank You Page</h3>
      <Section title="Thank You Page" defaultOpen>
        <ThankYouEditor />
      </Section>
    </>
  );
}