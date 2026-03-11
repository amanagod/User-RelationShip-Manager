import mongoose, { Schema } from 'mongoose';
import { IRelation } from './relation.types';

const RelationSchema = new Schema<IRelation>({
  from: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  to: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now, immutable: true },
});

RelationSchema.index({ from: 1, to: 1 }, { unique: true });

export const Relation = mongoose.model<IRelation>('Relation', RelationSchema);
