import { useRef, useEffect } from 'react';
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  RemoveFormatting,
} from 'lucide-react';

const COLORS = [
  { label: 'Default', value: '#f4f3ef' },
  { label: 'Orange', value: '#d97757' },
  { label: 'Green', value: '#22c55e' },
  { label: 'Blue', value: '#3b82f6' },
  { label: 'Yellow', value: '#eab308' },
  { label: 'Muted', value: '#9ca3af' },
  { label: 'Red', value: '#ef4444' },
];

export default function RichTextEditor({ value = '', onChange, minHeight = '100px', placeholder = '' }) {
  const editorRef = useRef(null);
  const savedSelectionRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedSelectionRef.current = sel.getRangeAt(0);
    }
  };

  const restoreSelection = () => {
    const sel = window.getSelection();
    if (sel && savedSelectionRef.current) {
      sel.removeAllRanges();
      sel.addRange(savedSelectionRef.current);
    }
  };

  const exec = (cmd, val = null) => {
    restoreSelection();
    document.execCommand(cmd, false, val);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
    saveSelection();
  };

  const applyColor = (color) => {
    restoreSelection();
    document.execCommand('foreColor', false, color);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
    if (!text) return;
    const sel = window.getSelection();
    if (!sel.rangeCount) return;
    sel.deleteFromDocument();

    const lines = text.split(/\r?\n/);
    const isBulletList = lines.length > 1 && lines.every((l) => !l.trim() || l.trim().startsWith('- ') || l.trim().startsWith('* '));

    if (isBulletList) {
      const ul = document.createElement('ul');
      lines.forEach((line) => {
        const item = line.trim().replace(/^[-*]\s+/, '');
        if (item) {
          const li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        }
      });
      sel.getRangeAt(0).insertNode(ul);
    } else {
      document.execCommand('insertText', false, text);
    }

    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div style={{ border: '1px solid var(--admin-input-border)', borderRadius: '6px', background: 'var(--admin-input-bg)', overflow: 'hidden' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.4rem 0.5rem', background: 'var(--admin-active-bg)', borderBottom: '1px solid var(--admin-input-border)', flexWrap: 'wrap' }}>
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('bold'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem', fontSize: '0.8rem' }}
          title="Bold"
        >
          <Bold size={14} />
        </button>
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('italic'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem', fontSize: '0.8rem' }}
          title="Italic"
        >
          <Italic size={14} />
        </button>
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('underline'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem', fontSize: '0.8rem' }}
          title="Underline"
        >
          <Underline size={14} />
        </button>

        <span style={{ width: '1px', height: '18px', background: 'var(--admin-border)', margin: '0 0.15rem' }} />

        {/* Alignment Actions */}
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('justifyLeft'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem' }}
          title="Align Left"
        >
          <AlignLeft size={14} />
        </button>
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('justifyCenter'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem' }}
          title="Align Center"
        >
          <AlignCenter size={14} />
        </button>
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('justifyRight'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem' }}
          title="Align Right"
        >
          <AlignRight size={14} />
        </button>
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('justifyFull'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem' }}
          title="Justify"
        >
          <AlignJustify size={14} />
        </button>

        <span style={{ width: '1px', height: '18px', background: 'var(--admin-border)', margin: '0 0.15rem' }} />

        {/* Lists */}
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('insertUnorderedList'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem' }}
          title="Bullet List"
        >
          <List size={14} />
        </button>
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('insertOrderedList'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem' }}
          title="Numbered List"
        >
          <ListOrdered size={14} />
        </button>

        <span style={{ width: '1px', height: '18px', background: 'var(--admin-border)', margin: '0 0.15rem' }} />

        {/* Color Palette Buttons */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', padding: '0 0.2rem' }}>
          {COLORS.map((c) => (
            <button
              key={c.value}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                applyColor(c.value);
              }}
              title={c.label}
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: c.value,
                border: '1px solid var(--admin-border)',
                cursor: 'pointer',
                padding: 0,
              }}
            />
          ))}
        </div>

        {/* Clear Formatting */}
        <button
          type="button"
          onMouseDown={(e) => { e.preventDefault(); exec('removeFormat'); }}
          className="admin-btn"
          style={{ padding: '0.25rem 0.4rem', marginLeft: 'auto' }}
          title="Remove Formatting"
        >
          <RemoveFormatting size={14} />
        </button>
      </div>

      {/* Editable Surface */}
      <div
        ref={editorRef}
        contentEditable
        onKeyUp={saveSelection}
        onMouseUp={saveSelection}
        onInput={() => {
          saveSelection();
          if (editorRef.current) {
            onChange(editorRef.current.innerHTML);
          }
        }}
        onPaste={handlePaste}
        className="rich-text-content"
        data-placeholder={placeholder}
        style={{
          minHeight,
          padding: '0.75rem',
          outline: 'none',
          color: 'var(--admin-text)',
          lineHeight: 1.6,
          fontSize: '0.92rem',
          wordBreak: 'break-word',
        }}
      />
    </div>
  );
}
