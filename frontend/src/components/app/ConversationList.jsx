import { MessageSquareText } from 'lucide-react';

export default function ConversationList({ items = [], onSelect }) {
  if (!items.length) {
    return <p className="muted small">No previous conversations.</p>;
  }

  return (
    <div className="conversation-list">
      {items.map((item, i) => (
        <button
          key={item.id || item.conversation_id || i}
          onClick={() => onSelect?.(item)}
          type="button"
        >
          <MessageSquareText size={16} style={{ flex: 'none' }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {item.title || item.prompt || item.question || `Conversation ${i + 1}`}
          </span>
        </button>
      ))}
    </div>
  );
}