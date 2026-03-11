import React from 'react';
import { Handle, Position } from 'reactflow';
import { getNodeColor } from '../../utils/colors';
import { useGraph } from '../../context/GraphContext';
import { useToast } from '../ui/Toast';
import styles from './graph.module.css';

interface UserNodeProps {
  data: {
    username: string;
    age: number;
    popularityScore: number;
    hobbies?: string[];
  };
  id: string;
}

const UserNode: React.FC<UserNodeProps> = ({ data, id }) => {
  const { addHobby } = useGraph();
  const { showToast } = useToast();
  const color = getNodeColor(data.popularityScore);

  const baseSize = 100;
  const size = Math.min(baseSize + data.popularityScore * 5, 220);

  const handleDoubleClick = async () => {
    try {
      await navigator.clipboard.writeText(id);
      showToast(`ID copied: ${id}`, 'info');
    } catch {
      showToast('Failed to copy ID', 'error');
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    const hobby = e.dataTransfer.getData('hobby');
    if (!hobby) return;
    try {
      await addHobby(id, hobby);
      showToast(`Added "${hobby}" to ${data.username}`, 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error adding hobby', 'error');
    }
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      onDoubleClick={handleDoubleClick}
      className={styles.userNode}
      style={{
        background: color,
        width: `${size}px`,
        minHeight: `${size * 0.6}px`,
        transform: `scale(${1 + data.popularityScore * 0.01})`,
      }}
      title={`${data.username} | Popularity: ${data.popularityScore} | Age: ${data.age}`}
    >
      <strong>{data.username}</strong>
      <div className={styles.nodeAge}>Age: {data.age}</div>
      <div className={styles.nodeScore}>Popularity: {data.popularityScore}</div>

      {data.hobbies && data.hobbies.length > 0 && (
        <div className={styles.nodeHobbies}>
          {data.hobbies.slice(0, 3).join(', ')}
          {data.hobbies.length > 3 && ' ...'}
        </div>
      )}

      <Handle type="source" position={Position.Right} className={styles.handle} />
      <Handle type="target" position={Position.Left} className={styles.handle} />
    </div>
  );
};

export default UserNode;
