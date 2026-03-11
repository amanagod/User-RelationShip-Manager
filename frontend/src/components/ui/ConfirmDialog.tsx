import React from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import styles from './ui.module.css';

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message: string;
  confirmText?: string;
  loading?: boolean;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  onClose,
  onConfirm,
  title = 'Confirm',
  message,
  confirmText = 'Confirm',
  loading,
}) => (
  <Modal open={open} onClose={onClose} title={title}>
    <p className={styles.confirmMessage}>{message}</p>
    <div className={styles.confirmActions}>
      <Button variant="ghost" onClick={onClose}>
        Cancel
      </Button>
      <Button variant="danger" onClick={onConfirm} loading={loading}>
        {confirmText}
      </Button>
    </div>
  </Modal>
);
