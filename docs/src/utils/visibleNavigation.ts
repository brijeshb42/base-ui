import { navigation } from '../data/navigation.mjs';

const showPrivatePages = process.env.SHOW_PRIVATE_PAGES === 'true';

export const visibleNavigation = Object.entries(navigation).map(([name, pages]) => ({
  name,
  pages: pages.filter((page) => page.badge !== 'Private' || showPrivatePages),
}));
