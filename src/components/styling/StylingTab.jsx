import { useBuilder } from '../../context/BuilderContext';
import {
  ColorField, Group, NumberField, RangeField, Segmented, Section,
  SelectField, ToggleField,
} from '../ui/Fields';
import { ButtonEditor, MarginEditor, RadiusEditor, TextStyleEditor } from '../ui/StyleEditors';

const TEXT = ['color', 'font', 'size', 'weight', 'style', 'align', 'margin'];
const BOX_TEXT = ['color', 'bg', 'borderColor', 'borderWidth', 'font', 'size', 'weight', 'style', 'align'];

function CrossEditor() {
  const { state, set } = useBuilder();
  const cross = state.styling.cross;

  const onIcon = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\//.test(file.type)) return alert('Please upload an image file');
    const reader = new FileReader();
    reader.onload = () => set('styling.cross.customIcon', reader.result);
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <>
      <ToggleField path="styling.cross.enabled" label="Enable Cross Button" />
      <SelectField
        path="styling.cross.style"
        label="Cross Style"
        options={[
          { value: 'classic', label: 'Classic' },
          { value: 'circle', label: 'Circle' },
          { value: 'square', label: 'Square' },
          { value: 'bold', label: 'Bold' },
        ]}
      />
      <div className="field">
        <span className="field-label">Upload Custom Icon</span>
        <div className="field-control">
          <input type="file" accept="image/*" onChange={onIcon} />
        </div>
      </div>
      {cross.customIcon && (
        <button type="button" className="btn-link danger" onClick={() => set('styling.cross.customIcon', null)}>
          Remove custom icon
        </button>
      )}
      <Group title="Colors">
        <ColorField path="styling.cross.color" label="Cross Color" />
        <ColorField path="styling.cross.fillColor" label="Fill Color" />
        <ColorField path="styling.cross.strokeColor" label="Stroke Color" />
      </Group>
      <NumberField path="styling.cross.size" label="Size" min={12} unit="px" />
      <MarginEditor path="styling.cross" />
    </>
  );
}

export default function StylingTab() {
  return (
    <>
      <Section title="Appearance" defaultOpen>
        <Group title="Colors">
          <ColorField path="styling.appearance.bgColor" label="Background Color" />
        </Group>
        <RadiusEditor path="styling.appearance.radius" />
        <Group title="Display">
          <NumberField path="styling.appearance.delay" label="Delay (seconds)" unit="s" />
        </Group>
        <Group title="Backdrop">
          <ColorField path="styling.appearance.backdropColor" label="Backdrop Color" />
          <RangeField path="styling.appearance.backdropOpacity" label="Backdrop Opacity" />
        </Group>
      </Section>

      <Section title="Question Title Styling">
        <TextStyleEditor path="styling.title" fields={TEXT} />
      </Section>

      <Section title="Subtitle Styling">
        <TextStyleEditor path="styling.subtitle" fields={TEXT} />
      </Section>

      <Section title="Option List Style">
        <SelectField
          path="styling.option.layout"
          label="Option Layout"
          options={[
            { value: 'radio', label: 'Radio Style' },
            { value: 'checkbox', label: 'Checkbox Style' },
            { value: 'filled', label: 'Filled Option' },
            { value: 'alternative', label: 'Alternative Layout (2 columns)' },
          ]}
        />
        <NumberField path="styling.option.height" label="Option Height" unit="px" />
        <NumberField path="styling.option.bulletSpacing" label="Bullet Spacing" unit="px" />
        <NumberField path="styling.option.optionSpacing" label="Option Spacing" unit="px" />
        <NumberField path="styling.option.radius" label="Corner Radius (all)" unit="px" />
      </Section>

      <Section title="Selected Option Styling">
        <TextStyleEditor path="styling.option.selected" fields={BOX_TEXT} />
      </Section>

      <Section title="Unselected Option Styling">
        <TextStyleEditor path="styling.option.unselected" fields={BOX_TEXT} />
      </Section>

      <Section title="Additional Comment Styling">
        <TextStyleEditor path="styling.comment" fields={BOX_TEXT} />
      </Section>

      <Section title="CTA Button Styling">
        <ButtonEditor path="styling.cta" />
      </Section>

      <Section title="Cross Button Styling">
        <CrossEditor />
      </Section>

      <Section title="Thank You Page Styling">
        <Group title="Title">
          <TextStyleEditor path="styling.thankYou.title" fields={TEXT} />
        </Group>
        <Group title="Subtitle">
          <TextStyleEditor path="styling.thankYou.subtitle" fields={TEXT} />
        </Group>
        <Group title="Image Styling">
          <NumberField path="styling.thankYou.image.width" label="Width" unit="px" />
          <NumberField path="styling.thankYou.image.height" label="Height" unit="px" />
          <MarginEditor path="styling.thankYou.image" />
        </Group>
        <Group title="Thank You Button Styling">
          <ButtonEditor path="styling.thankYou.button" />
        </Group>
      </Section>
    </>
  );
}