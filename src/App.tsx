import './App.css'
import { useState } from 'react'
import type { User } from './config/types'

type FormState = Omit<User, 'id'>
type EditingUser = Pick<User, 'id'>

const INITIAL_FORM: FormState = { name: '', email: '', phone: '' }

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [editingId, setEditingId] = useState<EditingUser['id'] | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const updateUser = (id: number, changes: Partial<FormState>) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === id ? { ...user, ...changes } : user))
    )
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (editingId !== null) {
      updateUser(editingId, form)
      setEditingId(null)
    } else {
      const newUser: User = { id: users.length + 1, ...form }
      setUsers((prev) => [...prev, newUser])
    }
    setForm(INITIAL_FORM)
  }


  const handleEditUser = (user: Pick<User, 'id' | 'name' | 'email' | 'phone'>) => {
    setEditingId(user.id)
    setForm({ name: user.name, email: user.email, phone: user.phone })
  }

  const handleDeleteUser = (id: Pick<User, 'id'>['id']) => {
    setUsers((prev) => prev.filter((user) => user.id !== id))
  }

  const handleCancel = () => {
    setEditingId(null)
    setForm(INITIAL_FORM)
  }

  return (
    <main>
      {/* ── Header ── */}
      <header className="app-header">
        <h1>User<span>Base</span></h1>
        <span className="user-count">{users.length} {users.length === 1 ? 'record' : 'records'}</span>
      </header>

      {/* ── Form ── */}
      <div className="form-card">
        <h2 className={editingId !== null ? 'editing' : ''}>
          {editingId !== null ? '✦ Editing record' : '+ New record'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="input-wrap">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                name="name"
                required
              />
            </div>
            <div className="input-wrap">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="text"
                value={form.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                name="email"
                required
              />
            </div>
            <div className="input-wrap">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                type="text"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 555 000 0000"
                name="phone"
                required
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId !== null ? '↑ Update' : '+ Add'}
            </button>
            {editingId !== null && (
              <button type="button" className="btn btn-ghost" onClick={handleCancel}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* ── Table ── */}
      <div className="table-card">
        <div className="table-header">
          <h2>All Users</h2>
        </div>
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5}>
                  <div className="empty-state">
                    <div className="empty-icon">◫</div>
                    <p>No records yet — add one above</p>
                  </div>
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className={editingId === user.id ? 'editing-row' : ''}>
                  <td className="id-cell">{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>
                    <div className="actions-cell">
                      <button className="btn-icon edit" onClick={() => handleEditUser(user)}>
                        Edit
                      </button>
                      <button className="btn-icon danger" onClick={() => handleDeleteUser(user.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default App