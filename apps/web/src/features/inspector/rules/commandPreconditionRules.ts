/**
 * Command preconditions derived from inspection state.
 */

import type { InspectionResult, TextFinding } from '../types/inspection';

export type InspectorCommand =
  | 'safeClean'
  | 'strictClean'
  | 'replaceSpaces'
  | 'removeBidi'
  | 'removeSelected'
  | 'normalizeLf'
  | 'normalizeNfc'
  | 'normalizeNfkc'
  | 'trimTrailing'
  | 'copy'
  | 'restore'
  | 'clear'
  | 'undo'
  | 'redo';

/**
 * Whether a command can run against the current inspection.
 *
 * @param command - Command identifier.
 * @param text - Current editor text.
 * @param originalText - Session original text.
 * @param inspection - Latest inspection, if any.
 * @param selected - Currently selected findings.
 * @param canUndo - History can move backward.
 * @param canRedo - History can move forward.
 * @returns `true` when the command should be enabled.
 */
export function canRunCommand(
  command: InspectorCommand,
  text: string,
  originalText: string,
  inspection: InspectionResult | null,
  selected: readonly TextFinding[],
  canUndo: boolean,
  canRedo: boolean,
): boolean {
  switch (command) {
    case 'safeClean':
      return Boolean(inspection?.findings.some((finding) => finding.safeDisposition === 'remove'));
    case 'strictClean':
      return Boolean(
        inspection?.findings.some(
          (finding) => finding.category !== 'confusable' && finding.category !== 'unusualSpace',
        ),
      );
    case 'replaceSpaces':
      return (
        selected.some((finding) => finding.category === 'unusualSpace') ||
        Boolean(inspection?.findings.some((finding) => finding.category === 'unusualSpace'))
      );
    case 'removeBidi':
      return (
        selected.some((finding) => finding.category === 'bidiControl') ||
        Boolean(inspection?.findings.some((finding) => finding.category === 'bidiControl'))
      );
    case 'removeSelected':
      return selected.some((finding) => finding.category !== 'confusable');
    case 'normalizeLf':
      return text.includes('\r');
    case 'normalizeNfc':
      return text.normalize('NFC') !== text;
    case 'normalizeNfkc':
      return text.normalize('NFKC') !== text;
    case 'trimTrailing':
      return /[ \t]$/m.test(text);
    case 'copy':
      return text.length > 0;
    case 'restore':
      return text !== originalText;
    case 'clear':
      return text.length > 0;
    case 'undo':
      return canUndo;
    case 'redo':
      return canRedo;
    default: {
      const exhaustive: never = command;
      return exhaustive;
    }
  }
}
