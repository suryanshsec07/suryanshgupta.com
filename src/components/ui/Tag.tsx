import styles from './Tag.module.css';

interface TagProps {
  label: string;
  variant?: 'default' | 'accent';
}

export function Tag({ label, variant = 'default' }: TagProps) {
  return (
    <span className={`${styles.tag} ${variant === 'accent' ? styles.accent : ''}`.trim()}>
      {label}
    </span>
  );
}
