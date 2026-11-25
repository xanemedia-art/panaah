import { useCallback, type MouseEvent, type ReactNode } from 'react';
import { Link, useNavigate, type LinkProps } from 'react-router-dom';
import { navigateWithViewTransition } from '../utils/webModern';

export function useTransitionNavigate() {
  const navigate = useNavigate();
  return useCallback(
    (to: string, focusSelector = 'main h1') => {
      navigateWithViewTransition(() => navigate(to), focusSelector);
    },
    [navigate]
  );
}

interface TransitionLinkProps extends Omit<LinkProps, 'to'> {
  to: string;
  children: ReactNode;
  focusSelector?: string;
}

export function TransitionLink({
  to,
  children,
  onClick,
  focusSelector = 'main h1',
  ...rest
}: TransitionLinkProps) {
  const transitionNavigate = useTransitionNavigate();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    transitionNavigate(to, focusSelector);
  };

  return (
    <Link to={to} onClick={handleClick} {...rest}>
      {children}
    </Link>
  );
}
