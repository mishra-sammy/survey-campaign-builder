
export const px = (value) => {
  if (value === undefined || value === null || value === '') return '0px';
  return typeof value === 'number' ? `${value}px` : value;
};

export const radiusCss = (radius = {}) => ({
  borderTopLeftRadius: px(radius.tl ?? 0),
  borderTopRightRadius: px(radius.tr ?? 0),
  borderBottomLeftRadius: px(radius.bl ?? 0),
  borderBottomRightRadius: px(radius.br ?? 0),
});

export const marginCss = (style = {}) => ({
  marginTop: px(style.mt ?? 0),
  marginBottom: px(style.mb ?? 0),
  marginLeft: px(style.ml ?? 0),
  marginRight: px(style.mr ?? 0),
});

export const textCss = (style = {}) => ({
  color: style.color || '#111827',
  fontFamily: style.fontFamily || 'Inter, sans-serif',
  fontSize: px(style.fontSize ?? 14),
  fontWeight: style.bold ? 700 : (style.fontWeight ?? 400),
  fontStyle: style.italic ? 'italic' : 'normal',
  textDecoration: style.underline ? 'underline' : 'none',
  textAlign: style.align || 'left',
});

export const optionCss = (style = {}) => ({
  display: 'flex',
  alignItems: 'center',
  boxSizing: 'border-box',
  color: style.color || '#111827',
  backgroundColor: style.bgColor || '#ffffff',
  border: `${style.borderWidth ?? 1}px solid ${style.borderColor || '#d1d5db'}`,
  fontFamily: style.fontFamily || 'Inter, sans-serif',
  fontSize: px(style.fontSize ?? 14),
  fontWeight: style.bold ? 700 : (style.fontWeight ?? 400),
  fontStyle: style.italic ? 'italic' : 'normal',
  textDecoration: style.underline ? 'underline' : 'none',
  textAlign: style.align || 'left',
});

export const buttonWrap = (style = {}) => ({
  display: 'flex',
  justifyContent:
    style.align === 'left'
      ? 'flex-start'
      : style.align === 'right'
        ? 'flex-end'
        : 'center',
  width: '100%',
  boxSizing: 'border-box',
  ...marginCss(style),
});

export const buttonStyle = (style = {}) => ({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxSizing: 'border-box',
  width: style.fullWidth ? '100%' : px(style.width ?? 180),
  minHeight: px(style.height ?? 46),
  padding: '0 16px',
  color: style.color || '#ffffff',
  backgroundColor: style.bgColor || '#4f46e5',
  border: `${style.borderWidth ?? 0}px solid ${style.borderColor || '#4f46e5'}`,
  borderRadius: radiusCss(style.radius).borderTopLeftRadius,
  fontFamily: style.fontFamily || 'Inter, sans-serif',
  fontSize: px(style.fontSize ?? 15),
  fontWeight: style.bold ? 700 : (style.fontWeight ?? 600),
  fontStyle: style.italic ? 'italic' : 'normal',
  textDecoration: style.underline ? 'underline' : 'none',
  cursor: 'pointer',
  textAlign: style.align || 'center',
  ...radiusCss(style.radius),
});
