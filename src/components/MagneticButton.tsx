import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PointerEvent, ReactNode } from 'react';
import { useRef } from 'react';
import { prefersReducedMotion } from '../three/webglUtils';

interface BaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

type ButtonVariant = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
  };

type AnchorVariant = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
  };

type MagneticButtonProps = ButtonVariant | AnchorVariant;

export function MagneticButton(props: MagneticButtonProps) {
  const { children, className = '', strength = 0.22, ...rest } = props;
  const elRef = useRef<HTMLElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    const el = elRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = elRef.current;
    if (!el) return;
    el.style.transform = 'translate3d(0px, 0px, 0px)';
  };

  const sharedClasses = `transition-transform duration-200 ease-out will-change-transform ${className}`;

  if (props.as === 'a') {
    const { as: _as, ...anchorProps } = rest as Omit<AnchorVariant, keyof BaseProps> & {
      as: 'a';
    };
    return (
      <a
        ref={(node) => {
          elRef.current = node;
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={sharedClasses}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const { as: _as, type = 'button', ...buttonProps } = rest as Omit<
    ButtonVariant,
    keyof BaseProps
  > & { as?: 'button' };

  return (
    <button
      ref={(node) => {
        elRef.current = node;
      }}
      type={type}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={sharedClasses}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
