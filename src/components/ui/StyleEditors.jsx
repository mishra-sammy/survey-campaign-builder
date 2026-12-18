
import {
  ColorField,
  Group,
  NumberField,
  Segmented,
  SelectField,
  StyleToggles,
  ToggleField,
  fontOptions,
} from './Fields';

const ALIGN = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
];

export function MarginEditor({ path, title = 'Margins' }) {
  return (
    <Group title={title}>
      <div className="grid2">
        <NumberField path={`${path}.mt`} label="Top" unit="px" />
        <NumberField path={`${path}.mb`} label="Bottom" unit="px" />
        <NumberField path={`${path}.ml`} label="Left" unit="px" />
        <NumberField path={`${path}.mr`} label="Right" unit="px" />
      </div>
    </Group>
  );
}

export function RadiusEditor({ path, title = 'Corner Radius' }) {
  return (
    <Group title={title}>
      <div className="grid2">
        <NumberField path={`${path}.tl`} label="Top Left" unit="px" />
        <NumberField path={`${path}.tr`} label="Top Right" unit="px" />
        <NumberField path={`${path}.bl`} label="Bottom Left" unit="px" />
        <NumberField path={`${path}.br`} label="Bottom Right" unit="px" />
      </div>
    </Group>
  );
}

export function TextStyleEditor({ path, fields }) {
  const has = (field) => fields.includes(field);

  return (
    <>
      {has('color') && (
        <ColorField path={`${path}.color`} label="Text Color" />
      )}
      {has('bg') && (
        <ColorField path={`${path}.bgColor`} label="Background Color" />
      )}
      {has('borderColor') && (
        <ColorField path={`${path}.borderColor`} label="Border Color" />
      )}
      {has('borderWidth') && (
        <NumberField path={`${path}.borderWidth`} label="Border Width" unit="px" />
      )}
      {has('font') && (
        <SelectField path={`${path}.fontFamily`} label="Font Family" options={fontOptions} />
      )}
      {has('size') && (
        <NumberField path={`${path}.fontSize`} label="Font Size" min={8} unit="px" />
      )}
      {has('weight') && (
        <NumberField path={`${path}.fontWeight`} label="Font Weight" min={100} />
      )}
      {has('style') && <StyleToggles path={path} />}
      {has('align') && (
        <Segmented path={`${path}.align`} label="Alignment" options={ALIGN} />
      )}
      {has('margin') && <MarginEditor path={path} />}
    </>
  );
}

export function ButtonEditor({ path }) {
  return (
    <>
      <ToggleField path={`${path}.fullWidth`} label="Occupy Full Width" />
      <Group title="Colors">
        <ColorField path={`${path}.borderColor`} label="Border" />
        <ColorField path={`${path}.color`} label="Text" />
        <ColorField path={`${path}.bgColor`} label="Background" />
      </Group>
      <SelectField path={`${path}.fontFamily`} label="Font" options={fontOptions} />
      <NumberField path={`${path}.fontSize`} label="Font Size" min={8} unit="px" />
      <StyleToggles path={path} />
      <NumberField path={`${path}.height`} label="Height" unit="px" />
      <NumberField path={`${path}.width`} label="Width" unit="px" />
      <NumberField path={`${path}.borderWidth`} label="Border Width" unit="px" />
      <RadiusEditor path={`${path}.radius`} />
      <Segmented path={`${path}.align`} label="Alignment" options={ALIGN} />
      <MarginEditor path={path} />
    </>
  );
}
