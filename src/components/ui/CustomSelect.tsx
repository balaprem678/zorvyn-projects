'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import styles from './CustomSelect.module.scss';
import clsx from 'clsx';

export interface SelectOption {
  value: string;
  label: string;
  group?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  className?: string;
  variant?: 'default' | 'compact';
}

export default function CustomSelect({
  value,
  onChange,
  options,
  placeholder = 'Select...',
  className,
  variant = 'default',
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const selectedOption = options.find((o) => o.value === value);

  // Group options
  const grouped = options.reduce<Record<string, SelectOption[]>>((acc, opt) => {
    const g = opt.group ?? '__none__';
    if (!acc[g]) acc[g] = [];
    acc[g].push(opt);
    return acc;
  }, {});

  const groups = Object.keys(grouped);
  const flatOptions = options; // for keyboard nav

  const close = useCallback(() => {
    setOpen(false);
    setFocusedIndex(-1);
  }, []);

  const handleSelect = (val: string) => {
    onChange(val);
    close();
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        close();
      }
    };
    if (open) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open, close]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
        setFocusedIndex(0);
      }
      return;
    }
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex((i) => Math.min(i + 1, flatOptions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && focusedIndex >= 0) {
      e.preventDefault();
      handleSelect(flatOptions[focusedIndex].value);
    }
  };

  // Scroll focused item into view
  useEffect(() => {
    if (focusedIndex >= 0 && listRef.current) {
      const item = listRef.current.querySelectorAll('[role="option"]')[focusedIndex] as HTMLElement;
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [focusedIndex]);

  return (
    <div
      ref={containerRef}
      className={clsx(styles.select, styles[`select--${variant}`], className, { [styles['select--open']]: open })}
      tabIndex={0}
      role="combobox"
      aria-expanded={open}
      aria-haspopup="listbox"
      onKeyDown={handleKeyDown}
      onClick={() => { setOpen((v) => !v); setFocusedIndex(-1); }}
    >
      {/* Trigger */}
      <div className={styles.select__trigger}>
        <span className={clsx(styles.select__value, { [styles['select__value--placeholder']]: !selectedOption })}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className={clsx(styles.select__arrow, { [styles['select__arrow--open']]: open })}>
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>

      {/* Dropdown */}
      {open && (
        <div className={styles.select__dropdown}>
          <ul ref={listRef} role="listbox" className={styles.select__list}>
            {groups.map((group) => (
              <li key={group}>
                {group !== '__none__' && (
                  <div className={styles.select__group}>{group}</div>
                )}
                {grouped[group].map((opt) => {
                  const flatIdx = flatOptions.findIndex((o) => o.value === opt.value);
                  return (
                    <div
                      key={opt.value}
                      role="option"
                      aria-selected={opt.value === value}
                      className={clsx(styles.select__option, {
                        [styles['select__option--selected']]: opt.value === value,
                        [styles['select__option--focused']]: flatIdx === focusedIndex,
                      })}
                      onMouseEnter={() => setFocusedIndex(flatIdx)}
                      onMouseDown={(e) => { e.preventDefault(); handleSelect(opt.value); }}
                    >
                      {opt.value === value && (
                        <span className={styles.select__check}>
                          <svg width="12" height="9" viewBox="0 0 12 9" fill="none">
                            <path d="M1 4L4.5 7.5L11 1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </span>
                      )}
                      <span className={opt.value === value ? '' : styles['select__option-label--offset']}>
                        {opt.label}
                      </span>
                    </div>
                  );
                })}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
