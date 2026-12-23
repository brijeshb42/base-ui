import * as React from 'react';

export const proseComponents = {
  em: (props) => <em className="MdEm" {...props} />,
  p: (props) => <p className="MdP" {...props} />,
  li: (props) => <li className="MdListItem" {...props} />,
  ul: (props) => <ul className="MdUl" {...props} />,
  ol: (props) => <ol className="MdOl" {...props} />,
} satisfies Record<string, React.FC<React.PropsWithChildren>>;
