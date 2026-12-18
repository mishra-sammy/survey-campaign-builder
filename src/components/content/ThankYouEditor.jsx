import { useBuilder } from '../../context/BuilderContext';
import { SelectField, TextField, ToggleField } from '../ui/Fields';

export default function ThankYouEditor() {
  const { state, set } = useBuilder();
  const ty = state.content.thankYou;

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    const reader = new FileReader();

    if (ext === 'json') {
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          set('content.thankYou.media', { type: 'lottie', name: file.name, data });
        } catch {
          alert('Invalid Lottie JSON file');
        }
      };
      reader.readAsText(file);
    } else if (['png', 'jpg', 'jpeg', 'gif'].includes(ext)) {
      reader.onload = () =>
        set('content.thankYou.media', { type: 'image', name: file.name, src: reader.result });
      reader.readAsDataURL(file);
    } else {
      alert('Supported formats: PNG, JPG, JPEG, GIF, Lottie (.json)');
    }
    e.target.value = '';
  };

  return (
    <div>
      <ToggleField path="content.thankYou.enabled" label="Enable Thank You Page" />

      {ty.enabled && (
        <>
          <div className="field">
            <span className="field-label">Upload Media</span>
            <div className="field-control">
              <input type="file" accept=".png,.jpg,.jpeg,.gif,.json" onChange={onFile} />
            </div>
          </div>
          {ty.media && (
            <p className="muted">
              Uploaded: {ty.media.name}{' '}
              <button type="button" className="btn-link danger" onClick={() => set('content.thankYou.media', null)}>
                Remove
              </button>
            </p>
          )}

          <TextField path="content.thankYou.title" label="Title" />
          <TextField path="content.thankYou.subtitle" label="Subtitle" multiline />
          <TextField path="content.thankYou.ctaText" label="CTA Button Text" />
          <SelectField
            path="content.thankYou.redirectType"
            label="Redirect"
            options={[
              { value: 'url', label: 'URL' },
              { value: 'close', label: 'Close survey' },
              { value: 'restart', label: 'Restart survey' },
            ]}
          />
          {ty.redirectType === 'url' && (
            <TextField path="content.thankYou.redirectUrl" label="URL" placeholder="https://example.com" />
          )}
        </>
      )}
    </div>
  );
}