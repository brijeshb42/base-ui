const MDN_URL = 'https://developer.mozilla.org/docs/Web';

const DOM_TYPES = [
  'ClipboardEvent',
  'Element',
  'Event',
  'FocusEvent',
  'HTMLAnchorElement',
  'HTMLButtonElement',
  'HTMLDivElement',
  'HTMLElement',
  'HTMLFormElement',
  'HTMLImageElement',
  'HTMLInputElement',
  'InputEvent',
  'KeyboardEvent',
  'MouseEvent',
  'PointerEvent',
  'ShadowRoot',
  'SubmitEvent',
  'TouchEvent',
  'UIEvent',
  'WheelEvent',
];

export const PLATFORM_LINKS = new Map([
  ...DOM_TYPES.map((name) => [name, `${MDN_URL}/API/${name}`] as const),
  ['Promise', `${MDN_URL}/JavaScript/Reference/Global_Objects/Promise`],
]);

export function getTypeHref(name: string, links: Record<string, string>) {
  return Object.hasOwn(links, name) ? links[name] : PLATFORM_LINKS.get(name);
}
