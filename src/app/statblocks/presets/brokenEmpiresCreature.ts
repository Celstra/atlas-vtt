// SPDX-License-Identifier: AGPL-3.0-only

import { BROKEN_EMPIRES_DICE_SET_ID } from '../../gameSystems/builtInDiceSets';
import type { BuiltInTemplate } from '../model/templateTypes';
import { builtIn, descriptionField, hiddenParts, nameField, portraitField, runInStat, stackedStat } from './presetParts';

export const BROKEN_EMPIRES_CREATURE: BuiltInTemplate = builtIn('builtin:broken-empires-creature', 'Broken Empires creature', 1, {
  description: 'A creature or foe for The Broken Empires: Difficulty, size, the combat numbers, attacks, skills, a d10 hit-location table with armour, and special abilities. Fields and layout only, no rules text.',
  diceSetId: BROKEN_EMPIRES_DICE_SET_ID,
  fields: [
    nameField(),
    portraitField(),
    { key: 'type', label: 'Kind', type: 'text', meaning: 'creature-type' },
    {
      key: 'difficulty', label: 'Difficulty', type: 'choice', meaning: 'rating',
      options: ['Easy', 'Medium', 'Challenging', 'Hard', 'Severe', 'Extreme'],
    },
    {
      key: 'size', label: 'Size', type: 'choice', meaning: 'size', open: true,
      options: ['Minute', 'Diminutive', 'Tiny', 'Little', 'Small', 'Medium', 'Large', 'Huge', 'Massive', 'Gargantuan', 'Colossal'],
    },
    { key: 'initiative', label: 'Initiative', type: 'number', meaning: 'initiative' },
    { key: 'movement', label: 'Movement', type: 'text', meaning: 'speed', unit: 'zones' },
    { key: 'ferocity', label: 'Ferocity', type: 'number' },
    { key: 'toughness', label: 'Toughness', type: 'number' },
    { key: 'dt', label: 'Death Threshold', type: 'number' },
    { key: 'resolve', label: 'Resolve', type: 'number' },
    {
      key: 'attacks', label: 'Attacks', type: 'entries', prompt: 'Add an attack',
      entry: {
        extras: [
          { key: 'skill', label: 'Skill', type: 'number' },
          { key: 'parry', label: 'Parry', type: 'number' },
          { key: 'damage', label: 'Dmg', type: 'text' },
          { key: 'maneuvers', label: 'Maneuvers', type: 'text' },
        ],
      },
    },
    { key: 'skills', label: 'Skills', type: 'pairs' },
    {
      key: 'locations', label: 'Hit Locations', type: 'scores', slots: ['d10', 'Location', 'AP'],
      rows: [['1-5', 'Body', 0], ['6', 'R Arm', 0], ['7', 'L Arm', 0], ['8', 'R Leg', 0], ['9', 'L Leg', 0], ['0', 'Head', 0]],
      align: ['center', 'start', 'center'], addColumns: false,
    },
    { key: 'abilities', label: 'Special Abilities', type: 'entries', prompt: 'Add an ability' },
    descriptionField(),
  ],
  ...hiddenParts('level', 'hp'),
  layout: {
    maxColumns: 2,
    columnWidth: 22,
    blocks: [
      { id: 'tbeline0', type: 'line', fields: ['difficulty', 'size'], separator: ' · ' },
      {
        id: 'tbestrip', type: 'row', blocks: [
          { ...stackedStat('tbeinit0', 'initiative'), label: 'Init' },
          { ...stackedStat('tbemove0', 'movement'), label: 'Move' },
          { ...stackedStat('tbefero0', 'ferocity'), label: 'Fer' },
          { ...stackedStat('tbetough', 'toughness'), label: 'Tough' },
          { ...stackedStat('tbedt000', 'dt'), label: 'DT' },
        ],
      },
      { ...runInStat('tberesol', 'resolve'), showWhen: { field: 'resolve', is: 'present' } },
      { id: 'tbeattck', type: 'entries', field: 'attacks', heading: 'Attacks', addLabel: 'Add attack' },
      { id: 'tbeskill', type: 'pairs', field: 'skills', label: 'Skills', rollable: true },
      { id: 'tbelocat', type: 'scores', field: 'locations', orientation: 'row' },
      { id: 'tbeabili', type: 'entries', field: 'abilities', heading: 'Special Abilities', addLabel: 'Add ability' },
    ],
  },
  sample: { name: 'Copperfen watcher', difficulty: 'Medium', size: 'Medium' },
});
