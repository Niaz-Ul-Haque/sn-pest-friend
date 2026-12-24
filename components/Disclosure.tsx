'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { FocusEvent, KeyboardEvent, MouseEvent, ReactNode } from 'react';

interface DisclosureProps {
  className: string;
  triggerClassName: string;
  panelClassName: string;
  trigger: ReactNode;
  children: ReactNode;
}

export default function Disclosure({ className, triggerClassName, panelClassName, trigger, children }: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeWhenOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener('pointerdown', closeWhenOutside);
    return () => document.removeEventListener('pointerdown', closeWhenOutside);
  }, [isOpen]);

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !isOpen) return;
    event.stopPropagation();
    close();
    triggerRef.current?.focus();
  }

  function closeWhenFocusLeaves({ currentTarget, relatedTarget }: FocusEvent) {
    if (relatedTarget && !currentTarget.contains(relatedTarget)) close();
  }

  function closeOnLinkClick(event: MouseEvent) {
    if ((event.target as Element).closest('a')) close();
  }

  return (
    <div ref={rootRef} className={className} data-open={isOpen} onKeyDown={closeOnEscape} onBlur={closeWhenFocusLeaves}>
      <button ref={triggerRef} type="button" className={triggerClassName} aria-expanded={isOpen} aria-controls={panelId} onClick={() => setIsOpen(!isOpen)}>
        {trigger}
      </button>
      <div id={panelId} className={panelClassName} onClick={closeOnLinkClick}>
        {children}
      </div>
    </div>
  );
}
