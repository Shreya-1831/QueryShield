import { useState } from 'react';

export default function PermissionEditor({ initial = [], onSave }) {
  const [rules, setRules] = useState(initial.join('\n'));

  return (
    <div className="panel">
      <label className="field-label">
        <span>Policy rules</span>
        <textarea
          rows={8}
          value={rules}
          onChange={(e) => setRules(e.target.value)}
          placeholder="Review the policy format supported by your backend."
        />
      </label>
      <p className="muted small" style={{ marginTop: '12px', marginBottom: '16px' }}>
        This editor is a UI template. Do not apply policy changes until a secured backend endpoint and validation are implemented.
      </p>
      <button
        type="button"
        className="button button-primary"
        onClick={() => onSave?.(rules)}
      >
        Submit policy draft
      </button>
    </div>
  );
}