import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {addonCategories, addonCategoryLabel, assertAddonCategories, isAddonCategory} from '@streamshare/plugin-sdk';

const registry = createRequire(import.meta.url)('@streamshare/plugin-sdk/addon-categories.json');

test('portable registry, SDK and localized topic codes agree', () => {
  assert.equal(registry.schema, 1);
  assert.deepEqual(addonCategories, Object.keys(registry.categories));
  assert.ok(isAddonCategory(registry.fallback));
  for (const code of addonCategories) {
    assert.match(code, /^[a-z]+$/);
    assertAddonCategories({categories:[code]});
    for (const [language, name] of Object.entries(registry.categories[code])) {
      assert.ok(name.trim());
      assert.equal(addonCategoryLabel(code, language), name);
    }
  }
  assert.equal(addonCategoryLabel('movies', 'fr-CA'), 'Films');
  assert.equal(addonCategoryLabel('movies', 'xx'), 'Movies');
  for (const [category, categories] of Object.entries(registry.legacy)) {
    assertAddonCategories({category});
    assertAddonCategories({categories});
    assert.equal(isAddonCategory(category), false);
  }
});

test('publishers can assign multiple distinct standard topics', () => {
  assertAddonCategories({});
  assertAddonCategories({categories:['movies','series','documentaries']});
  for (const categories of [null, [], 'movies', ['film'], ['Films'], ['movies-series'], ['constructor'],
    ['__proto__'], [42], ['movies','movies'], ['other','movies']]) {
    assert.throws(() => assertAddonCategories({categories}));
  }
  assert.throws(() => assertAddonCategories({category:'tools', categories:['tools']}));
});
