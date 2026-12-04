import { BROKEN_EMPIRES_DICE_SET_ID } from '../builtInDiceSets';
import type { SystemPreset } from '../../types/systemPresetTypes';
import { builtInPresetId, conditionsOf } from './presetHelpers';

/**
 * The Broken Empires preset sets abstract range bands on a five-foot grid,
 * movement steps, percentile checks, turn-order initiative, conditions,
 * WP and Resolve resources, and a creature statblock role.
 */
export const BROKEN_EMPIRES: SystemPreset = {
  id: builtInPresetId('tbe'),
  name: 'The Broken Empires',
  builtIn: true,
  rules: {
    gridDefaults: {
      unitType: 'feet',
      unitDistance: 5,
      measurementMode: 'abstract',
      diagonalRule: 'equidistant',
      abstractRangeBands: [
        { name: 'Engaged', maxSquares: 1 },
        { name: 'Close', maxSquares: 6 },
        { name: 'Short', maxSquares: 12 },
        { name: 'Medium', maxSquares: 20 },
        { name: 'Long', maxSquares: 40 },
        { name: 'Very Long', maxSquares: 60 },
        { name: 'Sight', maxSquares: 61 },
      ],
    },
    movement: {
      steps: [{ name: 'Move', multiple: 1, color: '#22c55e' }, { name: 'Run', multiple: 2, color: '#f59e0b' }],
      countPerTurn: true,
      speed: 30,
    },
    dice: { defaultRoll: '1d100', crit: 'roll-under' },
    diceSetId: BROKEN_EMPIRES_DICE_SET_ID,
    initiative: { mode: 'turn-order', roll: '1d10', firstSide: 'players' },
    conditions: conditionsOf('tbe', [
      { name: 'Engaged', color: '#b45309', icon: 'crossed-swords' },
      { name: 'Prone', color: '#d97706', icon: 'foot-trip' },
      { name: 'Grappled', color: '#0d9488', icon: 'grab' },
      { name: 'Restrained', color: '#0f766e', icon: 'imprisoned' },
      { name: 'Paralyzed', color: '#2563eb', icon: 'frozen-body' },
      { name: 'Disarmed', color: '#64748b', icon: 'sword' },
      { name: 'Blinded', color: '#334155', icon: 'blindfold', effect: 'blinded' },
      { name: 'Burning', color: '#ea580c', icon: 'flame' },
      { name: 'Poisoned', color: '#65a30d', icon: 'poison' },
      { name: 'Impaired', color: '#b91c1c', icon: 'broken-bone' },
      { name: 'Shock', color: '#facc15', icon: 'knocked-out-stars' },
      { name: 'Infected', color: '#4d7c0f', icon: 'vomiting' },
      { name: 'Dying', color: '#7f1d1d', icon: 'heartbeat' },
      { name: 'Unconscious', color: '#1e3a8a', icon: 'sleepy' },
      { name: 'Dead', color: '#1f2937', icon: 'skull' },
    ]),
    resources: [
      { key: 'wp', name: 'WP', field: 'dt', direction: 'fills', color: '#dc2626', defeatedWhenSpent: true, visibleToPlayers: false },
      { key: 'resolve', name: 'Resolve', field: 'resolve', direction: 'drains', color: '#a855f7', visibleToPlayers: false },
    ],
    statblockRoles: [{ id: 'creature', name: 'Creature', templateId: 'builtin:broken-empires-creature' }],
  },
};
