import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

interface BaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'md' | 'sm';
  className?: string;
}

interface LinkButtonProps extends BaseProps {
  to: string;
  href?: never;
  download?: never;
  onClick?: () => void;
}

interface ExternalLinkButtonProps extends BaseProps {
  href: string;
  to?: never;
  download?: boolean | string;
  target?: string;
  rel?: string;
}

interface NativeButtonProps extends BaseProps {
  to?: never;
  href?: never;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

type ButtonProps = LinkButtonProps | ExternalLinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', className = '' } = props;
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`.trim();

  if ('to' in props && props.to !== undefined) {
    return (
      <Link to={props.to} className={classes} onClick={props.onClick}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const isExternal = props.href.startsWith('http');
    return (
      <a
        href={props.href}
        className={classes}
        download={props.download}
        target={props.target ?? (isExternal ? '_blank' : undefined)}
        rel={props.rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      className={classes}
      disabled={props.disabled}
      onClick={props.onClick}
    >
      {children}
    </button>
  );
}
