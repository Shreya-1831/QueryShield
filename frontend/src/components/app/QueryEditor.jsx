import { useState } from 'react';
import { Send, Sparkles, Loader2 } from 'lucide-react';

export default function QueryEditor({ onSubmit, loading = false }) {
  const [prompt, setPrompt] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (prompt.trim()) {
      await onSubmit(prompt.trim());
    }
  }

  return (
    <form className="query-editor" onSubmit={submit}>
      <label htmlFor="query-prompt">
        <Sparkles size={17} /> Ask a question about data you are authorized to access
      </label>
      <textarea
        id="query-prompt"
        rows={4}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        maxLength={2000}
        placeholder="e.g. Summarize authorized employee records by department…"
        required
      />
      <div className="query-editor-footer">
        <span>{prompt.length}/2000 · Avoid entering secrets or credentials.</span>
        <button
          type="submit"
          className="button button-primary"
          disabled={loading || !prompt.trim()}
        >
          {loading ? (
            <>
              <span>Processing…</span>
              <Loader2 size={16} className="spin" />
            </>
          ) : (
            <>
              <span>Run secure query</span>
              <Send size={16} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}