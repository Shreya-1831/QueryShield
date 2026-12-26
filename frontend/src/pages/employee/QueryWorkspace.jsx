
import { useState, useRef, useEffect } from 'react';
import { PanelLeftClose, PanelLeft, Plus, Trash2, Search } from 'lucide-react';

import SQLPreview from '../../components/app/SQLPreview.jsx';
import ResultTable from '../../components/app/ResultTable.jsx';
import ResultChart from '../../components/app/ResultChart.jsx';
import PrivacyIndicator from '../../components/app/PrivacyIndicator.jsx';

import useQuery from '../../hooks/useQuery.js';
import useNotifications from '../../hooks/useNotifications.js';
import { getConversations, getConversation, deleteConversation } from '../../services/queryService.js';

const STARTER_PROMPTS = [
  {
    title: 'Active user breakdown',
    subtitle: 'Count verified users grouped by role',
    query: 'Show the count of active verified users grouped by their assigned role.',
  },
  {
    title: 'Recent audit activity',
    subtitle: 'View the 10 most recent authorized query executions',
    query: 'Show the 10 most recent successfully executed queries that passed SQL authorization, including query ID, prompt, authorized SQL, timestamp, and execution time in milliseconds.',
  },
  {
    title: 'Security & access anomalies',
    subtitle: 'Check denied or blocked query attempts',
    query: 'Summarize any blocked or unauthorized query attempts from the past 7 days.',
  },
  {
    title: 'Authorized table schemas',
    subtitle: 'Inspect tables available to my role',
    query: 'Which database tables and columns am I authorized to query?',
  },
];

export default function QueryWorkspace() {
  const { loading, error, run } = useQuery();
  const { notify } = useNotifications();

  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [prompt, setPrompt] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [searchHistory, setSearchHistory] = useState('');

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Auto-resize textarea height cleanly
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [prompt]);

  async function refreshChatHistory() {
    try {
      const conversations = await getConversations();
      setChatHistory(conversations);
    } catch (err) {
      notify('Unable to load chat history.', 'error');
    }
  }

  useEffect(() => {
    refreshChatHistory();
  }, []);

  async function openConversation(id) {
    if (loading || historyLoading) return;

    setHistoryLoading(true);

    try {
      const conversation = await getConversation(id);

      const restoredMessages = (conversation.messages || []).map(message => ({
        id: message.message_id,
        role: message.role,
        content: message.content,
        result: message.response_data || undefined,
        error: message.role === 'assistant' && !message.response_data
          ? message.content
          : undefined,
      }));

      setMessages(restoredMessages);
      setConversationId(conversation.conversation_id);
      setPrompt('');
    } catch (err) {
      notify('Unable to open this conversation.', 'error');
    } finally {
      setHistoryLoading(false);
    }
  }

  async function removeConversation(e, id) {
    e.stopPropagation();

    try {
      await deleteConversation(id);

      setChatHistory(previous =>
        previous.filter(chat => chat.conversation_id !== id)
      );

      if (conversationId === id) {
        startNewChat();
      }

      notify('Conversation deleted.', 'success');
    } catch (err) {
      notify('Unable to delete conversation.', 'error');
    }
  }

  function startNewChat() {
    if (loading) return;

    setMessages([]);
    setConversationId(null);
    setPrompt('');
    inputRef.current?.focus();
  }

  async function executePrompt(textToRun) {
    const question = textToRun.trim();
    if (!question || loading) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: question,
    };

    setMessages(previous => [...previous, userMessage]);
    setPrompt('');

    try {
      const result = await run(question, conversationId);

      if (result?.conversation_id) {
        setConversationId(result.conversation_id);
      }

      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        result,
      };

      setMessages(previous => [...previous, assistantMessage]);
      await refreshChatHistory();

      if (!result?.success) {
        notify(result?.reason || 'The request was not approved.', 'error');
      }
    } catch (err) {
      setMessages(previous => [
        ...previous,
        {
          id: Date.now() + 2,
          role: 'assistant',
          error: err.userMessage || err.message || 'Query failed.',
        },
      ]);

      notify(err.userMessage || err.message || 'Query failed.', 'error');
    }
  }

  function submit(e) {
    e?.preventDefault();
    executePrompt(prompt);
  }

  const filteredHistory = chatHistory.filter(chat =>
    (chat.title || 'New Chat').toLowerCase().includes(searchHistory.toLowerCase())
  );

  return (
    <div className={`query-layout ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
      <aside className="query-sidebar">
        <div className="query-sidebar-header">
          <strong>QueryShield</strong>
          <button type="button" onClick={() => setSidebarOpen(false)} title="Collapse sidebar">
            <PanelLeftClose size={19} />
          </button>
        </div>

        <button type="button" className="query-new-chat" onClick={startNewChat} disabled={loading}>
          <Plus size={18} />
          <span>New Chat</span>
        </button>

        <div className="query-history-search">
          <Search size={16} />
          <input
            value={searchHistory}
            onChange={e => setSearchHistory(e.target.value)}
            placeholder="Search chats..."
          />
        </div>

        <div className="query-history-label">YOUR CHATS</div>

        <div className="query-history-list">
          {historyLoading ? (
            <p className="query-history-empty">Loading chats...</p>
          ) : filteredHistory.length === 0 ? (
            <p className="query-history-empty">
              {searchHistory ? 'No matching conversations.' : 'Your conversations will appear here.'}
            </p>
          ) : (
            filteredHistory.map(chat => (
              <div
                key={chat.conversation_id}
                className={`query-history-item ${conversationId === chat.conversation_id ? 'active' : ''}`}
                onClick={() => openConversation(chat.conversation_id)}
                role="button"
                tabIndex={0}
                onKeyDown={e => {
                  if (e.key === 'Enter') openConversation(chat.conversation_id);
                }}
              >
                <span className="query-history-title">
                  {chat.title || 'New Chat'}
                </span>

                <button
                  type="button"
                  className="query-history-delete"
                  title="Delete conversation"
                  aria-label="Delete conversation"
                  onClick={e => removeConversation(e, chat.conversation_id)}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="query-sidebar-footer">
          <span>🔒 Secure · Local-first</span>
        </div>
      </aside>

      <div className="query-main-panel">
        {!sidebarOpen && (
          <button
            type="button"
            className="query-expand-sidebar"
            onClick={() => setSidebarOpen(true)}
            title="Open chat history"
          >
            <PanelLeft size={20} />
          </button>
        )}

        <div className="chat-workspace">
          <div className="chat-header">
            <div className="chat-header-meta">
              <span className="chat-status-badge">🔒 Read-Only SQL Guard</span>
              {conversationId && <span className="muted small">Session active</span>}
            </div>
          </div>

          <main className="chat-main">
            {messages.length === 0 ? (
              <div className="chat-welcome">
                <div className="chat-welcome-icon" aria-hidden="true">✦</div>
                <h2>How can I help you today?</h2>
                <p>
                  Ask questions about authorized enterprise data in natural language.
                  Follow-up questions stay in context automatically.
                </p>

                <div className="chat-starter-grid">
                  {STARTER_PROMPTS.map(item => (
                    <button
                      key={item.title}
                      type="button"
                      className="chat-starter-card"
                      onClick={() => executePrompt(item.query)}
                      disabled={loading}
                    >
                      <span className="chat-starter-title">{item.title}</span>
                      <span className="chat-starter-sub">{item.subtitle}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="chat-messages">
                {messages.map(message => (
                  <div
                    key={message.id}
                    className={`chat-message ${message.role === 'user' ? 'user-message' : 'assistant-message'}`}
                  >
                    {message.role === 'user' ? (
                      <div className="message-bubble">{message.content}</div>
                    ) : (
                      <div className="assistant-content">
                        <div className="assistant-avatar" aria-hidden="true">QS</div>
                        <div className="assistant-body">
                          <div className="assistant-header">
                            <span>QueryShield</span>
                          </div>

                          {message.error && (
                            <div className="inline-alert">{message.error}</div>
                          )}

                          {message.result && <ChatResponse result={message.result} />}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {loading && (
                  <div className="chat-message assistant-message">
                    <div className="assistant-content">
                      <div className="assistant-avatar" aria-hidden="true">QS</div>
                      <div className="assistant-body">
                        <div className="assistant-header">
                          <span>QueryShield</span>
                        </div>
                        <p className="chat-loading">
                          <span>Validating policy & generating SQL</span>
                          <span className="typing-dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>
            )}
          </main>

          <form className="chat-input-container" onSubmit={submit}>
            {error && (
              <div className="inline-alert" style={{ marginBottom: '10px' }}>
                {error}
              </div>
            )}

            <div className="chat-input-box">
              <textarea
                ref={inputRef}
                value={prompt}
                onChange={e => setPrompt(e.target.value)}
                placeholder="Ask QueryShield anything about your authorized data..."
                rows={1}
                maxLength={2000}
                disabled={loading}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    submit(e);
                  }
                }}
              />

              <button
                type="submit"
                className="chat-send-btn"
                disabled={loading || !prompt.trim()}
                aria-label="Send message"
              >
                ↑
              </button>
            </div>

            <div className="chat-footer-bar">
              <span>QueryShield validates and authorizes every database request.</span>
              <span>Enter to send • Shift + Enter for new line</span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

function ChatResponse({ result }) {
  const data = result.data;
  const visualization = result.visualization;

  return (
    <div className="chat-response">
      {result.response && <p>{result.response}</p>}

      {result.reason && (
        <div className="notice-card">
          <strong>{result.stage || 'Request status'}</strong>
          <p>{result.reason}</p>
          {result.safe_alternative && <p>Safe alternative: {result.safe_alternative}</p>}
        </div>
      )}

      {result.privacy && <PrivacyIndicator privacy={result.privacy} />}
      {result.sql && <SQLPreview sql={result.sql} />}

      {Array.isArray(data) && data.length > 0 && (
        <>
          {visualization?.type !== 'table' && visualization && (
            <ResultChart data={visualization.data ?? data} visualization={visualization} />
          )}
          <ResultTable data={data} />
        </>
      )}
    </div>
  );
}
