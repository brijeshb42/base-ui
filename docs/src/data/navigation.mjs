/**
 * @typedef {object} NavigationPage
 * @property {string} title
 * @property {string} url
 * @property {'Private' | 'Preview' | 'New'} [badge] Private pages are listed only outside production.
 * @property {boolean} [external]
 */

/** @type {Record<string, NavigationPage[]>} */
export const navigation = {
  Overview: [
    { title: 'Quick start', url: '/react/overview/quick-start' },
    { title: 'Accessibility', url: '/react/overview/accessibility' },
    { title: 'Releases', url: '/react/overview/releases' },
    { title: 'Community', url: '/react/overview/community' },
    { title: 'About Base UI', url: '/react/overview/about' },
  ],
  Handbook: [
    { title: 'Styling', url: '/react/handbook/styling' },
    { title: 'Animation', url: '/react/handbook/animation' },
    { title: 'Composition', url: '/react/handbook/composition' },
    { title: 'Customization', url: '/react/handbook/customization' },
    { title: 'Forms', url: '/react/handbook/forms' },
    { title: 'TypeScript', url: '/react/handbook/typescript' },
    { title: 'llms.txt', url: '/llms.txt', external: true },
  ],
  Components: [
    { title: 'Accordion', url: '/react/components/accordion' },
    { title: 'Alert Dialog', url: '/react/components/alert-dialog' },
    { title: 'Autocomplete', url: '/react/components/autocomplete' },
    { title: 'Avatar', url: '/react/components/avatar' },
    { title: 'Button', url: '/react/components/button' },
    { title: 'Checkbox', url: '/react/components/checkbox' },
    { title: 'Checkbox Group', url: '/react/components/checkbox-group' },
    { title: 'Collapsible', url: '/react/components/collapsible' },
    { title: 'Combobox', url: '/react/components/combobox' },
    { title: 'Context Menu', url: '/react/components/context-menu' },
    { title: 'Dialog', url: '/react/components/dialog' },
    { title: 'Drawer', url: '/react/components/drawer' },
    { title: 'Field', url: '/react/components/field' },
    { title: 'Fieldset', url: '/react/components/fieldset' },
    { title: 'Form', url: '/react/components/form' },
    { title: 'Input', url: '/react/components/input' },
    { title: 'Listbox', url: '/react/components/listbox', badge: 'Preview' },
    { title: 'Menu', url: '/react/components/menu' },
    { title: 'Menubar', url: '/react/components/menubar' },
    { title: 'Meter', url: '/react/components/meter' },
    { title: 'Navigation Menu', url: '/react/components/navigation-menu' },
    { title: 'Number Field', url: '/react/components/number-field' },
    { title: 'OTP Field', url: '/react/components/otp-field' },
    { title: 'Password Field', url: '/react/components/password-field', badge: 'Preview' },
    { title: 'Popover', url: '/react/components/popover' },
    { title: 'Preview Card', url: '/react/components/preview-card' },
    { title: 'Progress', url: '/react/components/progress' },
    { title: 'Radio Group', url: '/react/components/radio-group' },
    { title: 'Scroll Area', url: '/react/components/scroll-area' },
    { title: 'Select', url: '/react/components/select' },
    { title: 'Separator', url: '/react/components/separator' },
    { title: 'Slider', url: '/react/components/slider' },
    { title: 'Switch', url: '/react/components/switch' },
    { title: 'Tabs', url: '/react/components/tabs' },
    { title: 'Toast', url: '/react/components/toast' },
    { title: 'Toggle', url: '/react/components/toggle' },
    { title: 'Toggle Group', url: '/react/components/toggle-group' },
    { title: 'Toolbar', url: '/react/components/toolbar' },
    { title: 'Tooltip', url: '/react/components/tooltip' },
  ],
  Utils: [
    { title: 'CSP Provider', url: '/react/utils/csp-provider' },
    { title: 'Direction Provider', url: '/react/utils/direction-provider' },
    { title: 'mergeProps', url: '/react/utils/merge-props' },
    { title: 'useRender', url: '/react/utils/use-render' },
  ],
};
