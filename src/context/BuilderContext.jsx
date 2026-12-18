
import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { initialState, makeQuestion } from '../data/defaultState';

const BuilderContext = createContext(null);

export const getIn = (obj, path) =>
  path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

const setIn = (obj, keys, value) => {
  const [head, ...rest] = keys;
  const copy = Array.isArray(obj) ? [...obj] : { ...obj };
  copy[head] = rest.length ? setIn(obj[head], rest, value) : value;
  return copy;
};

export function BuilderProvider({ children }) {
  const [state, setState] = useState(initialState);

  const set = useCallback((path, value) => {
    setState((prev) => setIn(prev, path.split('.'), value));
  }, []);

  const update = useCallback((path, fn) => {
    setState((prev) => setIn(prev, path.split('.'), fn(getIn(prev, path))));
  }, []);

  const setNumPages = useCallback((value) => {
    const count = Math.max(1, Math.min(20, Number(value) || 1));

    setState((prev) => {
      const current = prev.content.questions;
      let next;

      if (count > current.length) {
        next = [...current];
        for (let i = current.length; i < count; i++) {
          next.push(makeQuestion(i + 1));
        }
      } else {
        next = current.slice(0, count);
      }

      return {
        ...prev,
        content: {
          ...prev.content,
          numPages: count,
          questions: next,
        },
      };
    });
  }, []);

  const value = useMemo(
    () => ({ state, set, update, setNumPages }),
    [state, set, update, setNumPages]
  );

  return (
    <BuilderContext.Provider value={value}>
      {children}
    </BuilderContext.Provider>
  );
}

export const useBuilder = () => {
  const ctx = useContext(BuilderContext);

  if (!ctx) {
    throw new Error('useBuilder must be used inside BuilderProvider');
  }

  return ctx;
};
