import React, { useState } from 'react';
import { useGraph } from '../../context/GraphContext';
import { useToast } from '../ui/Toast';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import styles from './user.module.css';

const CreateUserForm: React.FC = () => {
  const { createUser, deleteUser, users } = useGraph();
  const { showToast } = useToast();

  const [username, setUsername] = useState('');
  const [age, setAge] = useState(0);
  const [hobbies, setHobbies] = useState('');
  const [loading, setLoading] = useState(false);

  const [deleteId, setDeleteId] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    setLoading(true);
    try {
      await createUser({
        username: username.trim(),
        age,
        hobbies: hobbies
          .split(',')
          .map((h) => h.trim())
          .filter(Boolean),
      });
      showToast('User created!', 'success');
      setUsername('');
      setAge(0);
      setHobbies('');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error creating user', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleteLoading(true);
    try {
      await deleteUser(deleteId);
      showToast('User deleted', 'success');
      setDeleteId('');
      setShowDeleteConfirm(false);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Remove all relations first', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h3>Create User</h3>
        <Input
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Enter username"
          required
        />
        <Input
          label="Age"
          type="number"
          value={age}
          onChange={(e) => setAge(Number(e.target.value))}
          min={0}
          onFocus={(e) => (e.target as HTMLInputElement).select()}
        />
        <Input
          label="Hobbies"
          value={hobbies}
          onChange={(e) => setHobbies(e.target.value)}
          placeholder="Comma separated"
        />
        <Button type="submit" loading={loading}>
          Create User
        </Button>
      </form>

      <div className={styles.deleteSection}>
        <h3>Delete User</h3>
        <select
          className={styles.select}
          value={deleteId}
          onChange={(e) => setDeleteId(e.target.value)}
        >
          <option value="">Select a user...</option>
          {users.map((u) => (
            <option key={u._id} value={u._id}>
              {u.username}
            </option>
          ))}
        </select>
        <Button variant="danger" disabled={!deleteId} onClick={() => setShowDeleteConfirm(true)}>
          Delete User
        </Button>
      </div>

      <ConfirmDialog
        open={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete User"
        message={`Delete "${users.find((u) => u._id === deleteId)?.username}"? This cannot be undone.`}
        confirmText="Delete"
        loading={deleteLoading}
      />
    </div>
  );
};

export default CreateUserForm;
