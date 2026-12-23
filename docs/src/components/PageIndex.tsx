import { Link } from 'docs/src/components/Link';
import { proseComponents } from 'docs/src/mdx/proseComponents';
import { visibleNavigation } from 'docs/src/utils/visibleNavigation';

const { ul: List, li: Item } = proseComponents;

export function PageIndex({ section }: { section?: string }) {
  const pages =
    visibleNavigation.find(({ name }) => name === section)?.pages ??
    visibleNavigation.map(({ name }) => ({ title: name, url: `/react/${name.toLowerCase()}` }));

  return (
    <List>
      {pages.map(({ title, url }) => (
        <Item key={url}>
          <Link href={url}>{title}</Link>
        </Item>
      ))}
    </List>
  );
}
