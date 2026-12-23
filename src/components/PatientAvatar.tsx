import { useState } from 'react';

interface PatientAvatarProps {
  src: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function getThaiInitials(name: string): string {
  const cleaned = name
    .replace(/^(นาย|นางสาว|นาง|น\.ส\.|ด\.ช\.|ด\.ญ\.)\s*/g, '')
    .trim();
  const parts = cleaned.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0].slice(0, 1)}${parts[1].slice(0, 1)}`;
  }
  return cleaned.slice(0, 2) || 'ผป';
}

export function PatientAvatar({
  src,
  name,
  size = 'md',
  className = '',
}: PatientAvatarProps) {
  const [failed, setFailed] = useState(false);

  const sizeClass =
    size === 'lg'
      ? 'w-16 h-16 text-lg'
      : size === 'sm'
        ? 'w-10 h-10 text-sm'
        : 'w-12 h-12 text-base';

  if (!src || failed) {
    return (
      <div
        aria-label={name}
        className={`${sizeClass} rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-outline-variant shrink-0 flex items-center justify-center font-headline font-semibold select-none ${className}`}
      >
        {getThaiInitials(name)}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${sizeClass} rounded-full object-cover border border-light-outline-variant shrink-0 bg-light-surface-container ${className}`}
    />
  );
}
