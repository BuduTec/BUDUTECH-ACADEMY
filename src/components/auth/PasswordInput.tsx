'use client';

import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Input, type InputProps } from '@/components/ui/input';

/**
 * Password field with a Show/Hide toggle, so the person typing can
 * view the password before submitting. Hidden by default, every time
 * the form mounts. All other input props pass through unchanged, so
 * form field names, required checks and autocomplete keep working.
 */
export function PasswordInput({
  className,
  ...props
}: Omit<InputProps, 'type'>) {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <Input
        {...props}
        type={show ? 'text' : 'password'}
        className={`${className || ''} pr-20`}
      />
      <button
        type="button"
        onClick={() => setShow((value) => !value)}
        aria-label={show ? 'Hide password' : 'Show password'}
        aria-pressed={show}
        className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-btnavy hover:bg-btlight focus:outline-none focus:ring-2 focus:ring-btnavy"
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        <span>{show ? 'Hide' : 'Show'}</span>
      </button>
    </div>
  );
}
