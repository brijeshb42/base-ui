import * as ReactDOM from 'react-dom/server';
import { expect, it } from 'vitest';
import { presentRows, renderDescription } from './referenceView';

it('renders Markdown lists in reference descriptions with the docs list styles', () => {
  const view = ReactDOM.renderToStaticMarkup(
    renderDescription('- Close\n- Unmount\n\n3. Reset', {}),
  );

  expect(view).toContain('<ul class="MdUl">');
  expect(view).toContain('<li class="MdListItem">Close</li>');
  expect(view).toContain('<ol class="MdOl" start="3">');
});

it('links browser events and JSX components inside list items', () => {
  const view = ReactDOM.renderToStaticMarkup(
    renderDescription('- `MouseEvent` on `<Menu.Root open>`', {
      'Menu.Root': '#root',
    }),
  );

  expect(view).toContain('href="https://developer.mozilla.org/docs/Web/API/MouseEvent"');
  expect(view).toContain('&lt;<a href="#root">Menu.Root</a> open&gt;');
});

it('keeps readonly array types', () => {
  const row = {
    id: 'ListboxPreviewcreateItems-data',
    name: 'data',
    type: 'readonly Item[] | undefined',
    optional: false,
  };

  const { data } = presentRows({ data: row }, {});

  expect(data.typeText).toBe('readonly Item[]');
});
