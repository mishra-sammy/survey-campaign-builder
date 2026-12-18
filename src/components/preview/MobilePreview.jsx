
import { useEffect, useState } from 'react';
import { Lottie } from 'lottie-react';
import { useBuilder } from '../../context/BuilderContext';

import {
  buttonStyle,
  buttonWrap,
  marginCss,
  optionCss,
  px,
  radiusCss,
  textCss,
} from '../../utils/styleHelpers';

import CrossIcon from './CrossIcon';

export default function MobilePreview() {
  const { state } = useBuilder();

  const { questions, thankYou } = state.content;
  const s = state.styling;

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [comments, setComments] = useState({});
  const [visible, setVisible] = useState(false);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    setVisible(false);

    const timer = setTimeout(() => {
      setVisible(true);
    }, (Number(s.appearance.delay) || 0) * 1000);

    return () => clearTimeout(timer);
  }, [runKey]);

  const idx =
    typeof step === 'number'
      ? Math.min(step, questions.length - 1)
      : step;

  const q = typeof idx === 'number' ? questions[idx] : null;

  const restart = () => {
    setStep(0);
    setAnswers({});
    setComments({});
    setRunKey((k) => k + 1);
  };

  const finish = () => {
    setStep(thankYou.enabled ? 'thanks' : 'done');
  };

  const choose = (optId) => {
    setAnswers((a) => {
      const current = a[q.id] || [];

      if (s.option.layout === 'checkbox') {
        return {
          ...a,
          [q.id]: current.includes(optId)
            ? current.filter((x) => x !== optId)
            : [...current, optId],
        };
      }

      return { ...a, [q.id]: [optId] };
    });
  };

  const submit = () => {
    const picked = answers[q.id] || [];

    const rule = (q.logic || []).find((r) =>
      picked.includes(r.optionId)
    );

    if (rule) {
      if (rule.action === 'thankyou') {
        return finish();
      }

      const target = Number(rule.target);

      if (
        target >= 0 &&
        target < questions.length &&
        target !== idx
      ) {
        return setStep(target);
      }
    }

    if (idx < questions.length - 1) {
      setStep(idx + 1);
    } else {
      finish();
    }
  };

  const onThankYouCta = () => {
    if (thankYou.redirectType === 'url') {
      if (thankYou.redirectUrl) {
        window.open(
          thankYou.redirectUrl,
          '_blank',
          'noopener'
        );
      }
    } else if (thankYou.redirectType === 'restart') {
      restart();
    } else {
      setVisible(false);
    }
  };

  const renderOptions = () => {
    const o = s.option;
    const picked = answers[q.id] || [];
    const alt = o.layout === 'alternative';

    return (
      <div
        className={`opt-list ${alt ? 'alt' : ''}`}
        style={alt ? { gap: px(o.optionSpacing) } : undefined}
      >
        {q.options.map((opt) => {
          const selected = picked.includes(opt.id);
          const style = selected ? o.selected : o.unselected;

          return (
            <div
              key={opt.id}
              className="opt"
              onClick={() => choose(opt.id)}
              style={{
                ...optionCss(style),
                height: px(o.height),
                borderRadius: px(o.radius),
                gap: px(o.bulletSpacing),
                marginBottom: alt ? 0 : px(o.optionSpacing),
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                padding: '0 12px',
              }}
            >
              {o.layout === 'radio' && (
                <span
                  className="bullet round"
                  style={{ borderColor: style.borderColor }}
                >
                  {selected && (
                    <i style={{ background: style.borderColor }} />
                  )}
                </span>
              )}

              {o.layout === 'checkbox' && (
                <span
                  className="bullet square"
                  style={{
                    borderColor: style.borderColor,
                    background: selected
                      ? style.borderColor
                      : 'transparent',
                  }}
                >
                  {selected && '✓'}
                </span>
              )}

              <span style={{ flex: 1 }}>{opt.text}</span>
            </div>
          );
        })}
      </div>
    );
  };

  const renderQuestion = () => (
    <>
      <div style={{ ...textCss(s.title), ...marginCss(s.title) }}>
        {q.title}
      </div>

      <div style={{ ...textCss(s.subtitle), ...marginCss(s.subtitle) }}>
        {q.subtitle}
      </div>

      {renderOptions()}

      {q.allowComments && (
        <textarea
          rows={3}
          placeholder="Additional comments"
          value={comments[q.id] || ''}
          onChange={(e) =>
            setComments((c) => ({
              ...c,
              [q.id]: e.target.value,
            }))
          }
          style={{
            width: '100%',
            resize: 'none',
            padding: 10,
            borderRadius: 8,
            marginTop: 12,
            outline: 'none',
            ...optionCss(s.comment),
          }}
        />
      )}

      <div style={buttonWrap(s.cta)}>
        <button
          type="button"
          style={buttonStyle(s.cta)}
          onClick={submit}
        >
          {q.submitText}
        </button>
      </div>
    </>
  );

  const renderThankYou = () => {
    const t = s.thankYou;
    const media = thankYou.media;

    return (
      <div style={{ textAlign: 'center' }}>
        {media && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              ...marginCss(t.image),
            }}
          >
            {media.type === 'lottie' ? (
              <div
                style={{
                  width: px(t.image.width),
                  height: px(t.image.height),
                }}
              >
                <Lottie animationData={media.data} loop />
              </div>
            ) : (
              <img
                src={media.src}
                alt="Thank you"
                style={{
                  width: px(t.image.width),
                  height: px(t.image.height),
                  objectFit: 'contain',
                }}
              />
            )}
          </div>
        )}

        <div style={{ ...textCss(t.title), ...marginCss(t.title) }}>
          {thankYou.title}
        </div>

        <div style={{ ...textCss(t.subtitle), ...marginCss(t.subtitle) }}>
          {thankYou.subtitle}
        </div>

        <div style={buttonWrap(t.button)}>
          <button
            type="button"
            style={buttonStyle(t.button)}
            onClick={onThankYouCta}
          >
            {thankYou.ctaText}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="preview-wrap">
      <button
        type="button"
        className="btn-outline replay"
        onClick={restart}
      >
        ↻ Replay preview
      </button>

      <div className="phone">
        <div className="screen">

          <div className="fake-app">
            <div className="fake-line" style={{ width: '45%' }} />
            <div className="fake-hero" />
            <div className="fake-line" />
            <div className="fake-line" style={{ width: '80%' }} />
            <div className="fake-line" style={{ width: '60%' }} />
          </div>

          {!visible && (
            <div className="closed-note">
              Survey closed or waiting for delay. Press Replay.
            </div>
          )}

          {visible && (
            <>
              <div
                className="backdrop"
                style={{
                  background: s.appearance.backdropColor,
                  opacity: s.appearance.backdropOpacity,
                }}
              />

              <div className="overlay">
                <div
                  className="card"
                  style={{
                    background: s.appearance.bgColor,
                    borderRadius: radiusCss(s.appearance.radius),
                  }}
                >
                  {s.cross.enabled && (
                    <button
                      type="button"
                      className="cross-btn"
                      style={marginCss(s.cross)}
                      onClick={() => setVisible(false)}
                      aria-label="Close"
                    >
                      <CrossIcon cross={s.cross} />
                    </button>
                  )}

                  {q && renderQuestion()}

                  {step === 'thanks' && renderThankYou()}

                  {step === 'done' && (
                    <p style={{ textAlign: 'center', padding: '40px 0' }}>
                      Survey submitted ✓
                    </p>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
