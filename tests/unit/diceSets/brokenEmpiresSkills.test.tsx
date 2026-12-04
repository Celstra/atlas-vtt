// @vitest-environment jsdom
import React from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { defaultDiceSet } from '../../../src/app/gameSystems/diceSetResolution';
import { TemplateLibrary } from '../../../src/app/statblocks/library/TemplateLibrary';
import { BROKEN_EMPIRES_CREATURE } from '../../../src/app/statblocks/presets/brokenEmpiresCreature';
import { StatblockSheet } from '../../../src/app/statblocks/render/StatblockSheet';
import { OffMapRollsContext } from '../../../src/app/statblocks/render/shared/offMapRolls';
import { DiceTool, type RollOptions } from '../../../src/app/tools/DiceTool';
import type { DiceRollResult } from '../../../src/app/types/diceTypes';
import { EventEmitter } from '../../../src/app/utils/typedEmitter';
import { createInMemoryApp } from '../../mocks/inMemoryVault';

vi.mock('../../../src/app/atlasViewType', () => ({ ATLAS_VIEW_TYPE: 'atlas-vtt' }));

afterEach(cleanup);

describe('Broken Empires skill rolls', () => {
  it.each([
    ['on a map with a note', true, 'Watcher.md'],
    ['off the map with a note', false, 'Watcher.md'],
  ])('rolls a skill as a check with the template\'s set %s', (_, onMap, sourcePath) => {
    const { app } = createInMemoryApp({ files: { 'Watcher.md': '---\nstatblock: true\n---\n' } });
    Object.assign(app.metadataCache, {
      getFileCache: () => ({ frontmatter: { statblock: true, 'atlas-template': BROKEN_EMPIRES_CREATURE.id } }),
    });
    const tool = new DiceTool(new EventEmitter(), defaultDiceSet, {
      random: () => 0.415,
      rollId: () => 'skill-roll',
      roller: () => 'GM',
      onFormulaError: (error) => { throw new Error(JSON.stringify(error)); },
    });
    Object.assign(app.workspace, {
      getLeavesOfType: () => onMap ? [{ view: { serviceManager: { getToolController: () => ({ getDiceTool: () => tool }) } } }] : [],
    });
    const offMap = {
      roll: (formula: string, source: NonNullable<DiceRollResult['source']>, options?: RollOptions) => tool.rollDice(formula, source, undefined, options),
      rollingDice: (set?: RollOptions['set']) => tool.rollingDice(set),
      show: vi.fn(),
    };
    try {
      render(
        <OffMapRollsContext.Provider value={offMap}>
          <StatblockSheet
            template={BROKEN_EMPIRES_CREATURE.template}
            name={BROKEN_EMPIRES_CREATURE.name}
            fields={{ name: 'Copperfen watcher', skills: { Awareness: 65 } }}
            variant="full"
            app={app}
            sourcePath={sourcePath}
          />
        </OffMapRollsContext.Provider>,
      );
      fireEvent.click(screen.getByRole('button', { name: 'Roll +65' }));
      const [roll] = tool.state.rollHistory;
      expect(roll?.diceSet?.id).toBe('builtin:broken-empires');
      expect(roll?.formula).toBe('1d100');
      expect(roll?.total).toBe(42);
      expect(roll?.check).toEqual({ target: 65, terms: [{ label: 'Awareness', value: 65 }], passed: true, levels: 4 });
      expect(roll?.source?.abilityName).toBe('Awareness');
    } finally {
      cleanup();
      TemplateLibrary.release(app);
    }
  });
});
