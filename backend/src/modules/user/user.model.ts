import mongoose, { Schema } from 'mongoose';
import { IUser } from './user.types';

const UserSchema = new Schema<IUser>({
  username: { type: String, required: true, trim: true },
  age: { type: Number, required: true, min: 0 },
  hobbies: { type: [String], default: [] },
  popularityScore: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now, immutable: true },
});

export const User = mongoose.model<IUser>('User', UserSchema);
