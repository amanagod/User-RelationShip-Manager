import { Document, Types } from 'mongoose';

export interface IRelation extends Document {
  _id: Types.ObjectId;
  from: Types.ObjectId;
  to: Types.ObjectId;
  createdAt: Date;
}
