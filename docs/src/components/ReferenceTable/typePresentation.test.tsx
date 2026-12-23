import * as ReactDOM from 'react-dom/server';
import { expect, it } from 'vitest';
import { TypeText } from './typePresentation';

it('uses one span for neighbouring tokens of the same class', () => {
  const view = ReactDOM.renderToStaticMarkup(
    <TypeText value="'a' | function | Menu.Root" links={{ 'Menu.Root': '#root' }} />,
  );

  expect(view).toBe(
    '<span class="dk-string">&#x27;a&#x27;</span> ' +
      '<span class="dk-keyword">| function |</span> ' +
      '<a href="#root"><span class="dk-function">Menu</span>.<span class="dk-function">Root</span></a>',
  );
});
