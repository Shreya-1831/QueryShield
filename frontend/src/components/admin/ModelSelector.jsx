export default function ModelSelector({ models = [], value, onChange }) {
  return (
    <label className="field-label">
      <span>Local Ollama model</span>
      <select
        value={value || ''}
        onChange={(e) => onChange?.(e.target.value)}
      >
        <option value="">Select model</option>
        {models.map((m, i) => {
          const name = typeof m === 'string' ? m : m.name || m.model || String(i);
          return (
            <option key={name} value={name}>
              {name}
            </option>
          );
        })}
      </select>
    </label>
  );
}