
import api from './apiClient.js';

export async function submitQuery(prompt, conversationId) {
  const payload = { prompt };

  if (conversationId) {
    payload.conversation_id = conversationId;
  }

  const { data } = await api.post(
    '/api/query/conversation',
    payload
  );

  return data;
}

export async function getConversations() {
  const { data } = await api.get('/api/query/conversations');
  return data?.items ?? [];
}

export async function getConversation(conversationId) {
  const { data } = await api.get(
    `/api/query/conversation/${encodeURIComponent(conversationId)}`
  );
  return data;
}

export async function deleteConversation(conversationId) {
  const { data } = await api.delete(
    `/api/query/conversation/${encodeURIComponent(conversationId)}`
  );
  return data;
}
