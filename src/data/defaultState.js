let counter = 0;
export const newId = () => `id_${Date.now().toString(36)}_${counter++}`;

export const makeOption = (text) => ({ id: newId(), text });

export const makeQuestion = (n) => ({
  id: newId(),
  title: `Question ${n}`,
  subtitle: 'Choose the option that fits best',
  options: [makeOption('Option 1'), makeOption('Option 2')],
  allowComments: false,
  submitText: 'Submit',
  logic: [], // { id, optionId, action: 'goto' | 'thankyou', target }
});

const FONT = 'Inter, sans-serif';

const textStyle = (o = {}) => ({
  color: '#111827',
  fontFamily: FONT,
  fontSize: 18,
  fontWeight: 600,
  bold: false,
  italic: false,
  underline: false,
  align: 'left',
  mt: 0,
  mb: 6,
  ml: 0,
  mr: 0,
  ...o,
});

const optionStyle = (o = {}) => ({
  color: '#111827',
  fontFamily: FONT,
  fontSize: 14,
  fontWeight: 500,
  bold: false,
  italic: false,
  underline: false,
  align: 'left',
  bgColor: '#ffffff',
  borderColor: '#d1d5db',
  borderWidth: 1,
  ...o,
});

const buttonStyle = (o = {}) => ({
  fullWidth: true,
  color: '#ffffff',
  bgColor: '#4f46e5',
  borderColor: '#4f46e5',
  borderWidth: 0,
  fontFamily: FONT,
  fontSize: 15,
  fontWeight: 600,
  bold: true,
  italic: false,
  underline: false,
  height: 46,
  width: 180,
  radius: { tl: 12, tr: 12, bl: 12, br: 12 },
  align: 'center',
  mt: 16,
  mb: 0,
  ml: 0,
  mr: 0,
  ...o,
});

export const initialState = {
  content: {
    numPages: 2,
    questions: [makeQuestion(1), makeQuestion(2)],
    thankYou: {
      enabled: true,
      media: null, // { type: 'image' | 'lottie', name, src?, data? }
      title: 'Thank you!',
      subtitle: 'Your response has been recorded.',
      ctaText: 'Done',
      redirectType: 'close', // 'url' | 'close' | 'restart'
      redirectUrl: 'https://example.com',
    },
  },
  styling: {
    appearance: {
      bgColor: '#ffffff',
      radius: { tl: 20, tr: 20, bl: 20, br: 20 },
      delay: 0,
      backdropColor: '#000000',
      backdropOpacity: 0.5,
    },
    title: textStyle({ mt: 18 }),
    subtitle: textStyle({ fontSize: 13, fontWeight: 400, color: '#6b7280', mb: 16 }),
    option: {
      layout: 'radio', // radio | checkbox | filled | alternative
      height: 44,
      bulletSpacing: 10,
      optionSpacing: 8,
      radius: 10,
      selected: optionStyle({
        bgColor: '#eef2ff',
        borderColor: '#4f46e5',
        color: '#3730a3',
        borderWidth: 2,
      }),
      unselected: optionStyle(),
    },
    comment: optionStyle({ fontSize: 13 }),
    cta: buttonStyle(),
    cross: {
      enabled: true,
      style: 'circle', // classic | circle | square | bold
      customIcon: null,
      color: '#374151',
      fillColor: '#f3f4f6',
      strokeColor: '#d1d5db',
      size: 28,
      mt: 10,
      mb: 0,
      ml: 0,
      mr: 10,
    },
    thankYou: {
      title: textStyle({ align: 'center', fontSize: 22, fontWeight: 700, mt: 8 }),
      subtitle: textStyle({ align: 'center', fontSize: 14, fontWeight: 400, color: '#6b7280' }),
      image: { width: 140, height: 140, mt: 24, mb: 12, ml: 0, mr: 0 },
      button: buttonStyle({ mt: 20 }),
    },
  },
};