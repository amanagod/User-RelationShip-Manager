import React, { useEffect, useCallback, useState } from 'react';
import ReactFlow, {
  useNodesState,
  useEdgesState,
  Controls,
  Background,
} from 'reactflow';
import type { Connection, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import UserNode from './UserNode';
import PopularityLegend from './PopularityLegend';
import { useGraph } from '../../context/GraphContext';
import { useToast } from '../ui/Toast';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { Loader } from '../ui/Loader';
import styles from './graph.module.css';

const nodeTypes = { custom: UserNode };

const GraphCanvas: React.FC = () => {
  const { users, relations, loading, error, linkUsers, unlinkUsers } = useGraph();
  const { showToast } = useToast();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [confirmEdge, setConfirmEdge] = useState<Edge | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const radius = 300;
    const centerX = 600;
    const centerY = 400;
    const count = users.length || 1;

    const mappedNodes = users.map((u, i) => {
      const angle = (2 * Math.PI * i) / count;
      return {
        id: u._id,
        type: 'custom' as const,
        position: {
          x: centerX + radius * Math.cos(angle),
          y: centerY + radius * Math.sin(angle),
        },
        data: {
          username: u.username,
          age: u.age,
          popularityScore: u.popularityScore ?? 0,
          hobbies: u.hobbies,
        },
      };
    });

    const mappedEdges = relations.map((r, i) => ({
      id: `e-${r.from}-${r.to}-${i}`,
      source: r.to,
      target: r.from,
    }));

    setNodes(mappedNodes);
    setEdges(mappedEdges);
  }, [users, relations, setNodes, setEdges]);

  const onConnect = useCallback(
    async (params: Connection) => {
      if (!params.source || !params.target) return;
      try {
        await linkUsers(params.target, params.source);
        showToast('Relation created', 'success');
      } catch (err) {
        showToast(err instanceof Error ? err.message : 'Error creating relation', 'error');
      }
    },
    [linkUsers, showToast]
  );

  const onEdgeClick = useCallback((_event: React.MouseEvent, edge: Edge) => {
    setConfirmEdge(edge);
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!confirmEdge) return;
    setDeleting(true);
    try {
      await unlinkUsers(confirmEdge.source, confirmEdge.target);
      showToast('Relation removed', 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Error removing relation', 'error');
    } finally {
      setDeleting(false);
      setConfirmEdge(null);
    }
  }, [confirmEdge, unlinkUsers, showToast]);

  if (loading) {
    return (
      <div className={styles.center}>
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.center}>
        <p className={styles.error}>{error}</p>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        onEdgeClick={onEdgeClick}
        fitView
      >
        <Controls />
        <Background />
        <PopularityLegend />
      </ReactFlow>

      <ConfirmDialog
        open={!!confirmEdge}
        onClose={() => setConfirmEdge(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Relation"
        message="Are you sure you want to remove this relation?"
        confirmText="Delete"
        loading={deleting}
      />
    </div>
  );
};

export default GraphCanvas;
