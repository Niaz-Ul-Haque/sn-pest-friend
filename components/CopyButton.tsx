'use client';

import { useEffect, useState } from 'react';

interface CopyButtonProps {
  text: string;
  label: string;
  copied: string;
  copyFailed: string;
}

export default function CopyButton({ text, label, copied, copyFailed }: CopyButtonProps) {
  const [status, setStatus] = useState('');
  useEffect(() => setStatus(''), [text]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(copied);
    } catch {
      setStatus(copyFailed);
    }
  }

  return (
    <>
      <button type="button" className="btn btn-secondary" onClick={copy}>{label}</button>
      <p role="status" className="hint">{status}</p>
    </>
  );
}
