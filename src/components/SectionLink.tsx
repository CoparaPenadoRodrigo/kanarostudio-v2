import type { ComponentProps, MouseEvent } from 'react';

type SectionLinkProps = Omit<ComponentProps<'a'>, 'href'> & {
  to: string;
};

export function SectionLink({ to, onClick, ...props }: SectionLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (`${window.location.pathname}${window.location.hash}` !== to) return;

    event.preventDefault();
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (to === '/') window.scrollTo({ top: 0, behavior });
    else document.getElementById(to.slice(2))?.scrollIntoView({ behavior });
  }

  return <a {...props} href={to} onClick={handleClick} />;
}
