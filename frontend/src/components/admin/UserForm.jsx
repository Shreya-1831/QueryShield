import { useState } from 'react';

export default function UserForm({ onSubmit }) {
  const [form, setForm] = useState({
    windows_username: '',
    employee_id: '',
    role: 'Employee',
  });

  function change(e) {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  }

  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.(form);
      }}
    >
      <label className="field-label">
        <span>Windows username</span>
        <input
          name="windows_username"
          value={form.windows_username}
          onChange={change}
          required
        />
      </label>

      <label className="field-label">
        <span>Employee ID</span>
        <input
          name="employee_id"
          value={form.employee_id}
          onChange={change}
          required
        />
      </label>

      <label className="field-label">
        <span>Role</span>
        <select name="role" value={form.role} onChange={change}>
          <option>Employee</option>
          <option>Admin</option>
        </select>
      </label>

      <p className="muted small">
        The backend must verify identity mappings and enforce role changes.
      </p>

      <button type="submit" className="button button-primary">
        Save user mapping
      </button>
    </form>
  );
}