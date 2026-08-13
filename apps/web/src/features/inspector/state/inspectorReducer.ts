/**
 * Inspector session reducer. Analysis never enters undo history.
 */

import type { InspectionResult, TextFinding } from '../types';

export type InspectorState = Readonly<{
  originalText: string;
  currentText: string;
  revision: number;
  past: readonly string[];
  future: readonly string[];
  selectedFindingId: string | null;
  inspection: InspectionResult | null;
  fallbackEditor: boolean;
  exportPrivacyAcknowledged: boolean;
  statusMessage: string;
  strictOpen: boolean;
}>;

export type InspectorAction =
  | Readonly<{ type: 'setText'; text: string }>
  | Readonly<{ type: 'commitText'; text: string }>
  | Readonly<{ type: 'setInspection'; inspection: InspectionResult; revision: number }>
  | Readonly<{ type: 'selectFinding'; id: string | null }>
  | Readonly<{ type: 'undo' }>
  | Readonly<{ type: 'redo' }>
  | Readonly<{ type: 'restore' }>
  | Readonly<{ type: 'clear' }>
  | Readonly<{ type: 'toggleFallback' }>
  | Readonly<{ type: 'acknowledgeExportPrivacy' }>
  | Readonly<{ type: 'setStatus'; message: string }>
  | Readonly<{ type: 'setStrictOpen'; open: boolean }>;

const MAX_HISTORY = 30;

export const initialInspectorState: InspectorState = {
  originalText: '',
  currentText: '',
  revision: 0,
  past: [],
  future: [],
  selectedFindingId: null,
  inspection: null,
  fallbackEditor: true,
  exportPrivacyAcknowledged: false,
  statusMessage: '',
  strictOpen: false,
};

/**
 * Reduce inspector session state.
 *
 * @param state - Current session.
 * @param action - Session command.
 * @returns Next immutable state.
 */
export function inspectorReducer(state: InspectorState, action: InspectorAction): InspectorState {
  switch (action.type) {
    case 'setText':
      return {
        ...state,
        currentText: action.text,
        revision: state.revision + 1,
        selectedFindingId: null,
      };
    case 'commitText': {
      if (action.text === state.currentText) {
        return state;
      }
      const past = [...state.past, state.currentText].slice(-MAX_HISTORY);
      return {
        ...state,
        originalText: state.originalText === '' ? action.text : state.originalText,
        currentText: action.text,
        past,
        future: [],
        revision: state.revision + 1,
        selectedFindingId: null,
      };
    }
    case 'setInspection':
      if (action.revision !== state.revision) {
        return state;
      }
      return { ...state, inspection: action.inspection };
    case 'selectFinding':
      return { ...state, selectedFindingId: action.id };
    case 'undo': {
      const previous = state.past[state.past.length - 1];
      if (previous === undefined) {
        return state;
      }
      return {
        ...state,
        currentText: previous,
        past: state.past.slice(0, -1),
        future: [state.currentText, ...state.future],
        revision: state.revision + 1,
      };
    }
    case 'redo': {
      const next = state.future[0];
      if (next === undefined) {
        return state;
      }
      return {
        ...state,
        currentText: next,
        past: [...state.past, state.currentText],
        future: state.future.slice(1),
        revision: state.revision + 1,
      };
    }
    case 'restore':
      return {
        ...state,
        currentText: state.originalText,
        past: [...state.past, state.currentText].slice(-MAX_HISTORY),
        future: [],
        revision: state.revision + 1,
      };
    case 'clear':
      return {
        ...initialInspectorState,
        fallbackEditor: state.fallbackEditor,
        exportPrivacyAcknowledged: state.exportPrivacyAcknowledged,
        revision: state.revision + 1,
      };
    case 'toggleFallback':
      return { ...state, fallbackEditor: !state.fallbackEditor };
    case 'acknowledgeExportPrivacy':
      return { ...state, exportPrivacyAcknowledged: true };
    case 'setStatus':
      return { ...state, statusMessage: action.message };
    case 'setStrictOpen':
      return { ...state, strictOpen: action.open };
    default: {
      const exhaustive: never = action;
      return exhaustive;
    }
  }
}

export function selectedFinding(state: InspectorState): TextFinding | null {
  if (state.selectedFindingId === null || state.inspection === null) {
    return null;
  }
  return (
    state.inspection.findings.find((finding) => finding.id === state.selectedFindingId) ?? null
  );
}
