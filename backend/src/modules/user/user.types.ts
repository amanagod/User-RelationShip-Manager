import { Document, Types } from 'mongoose';

export interface IUser extends Document {
  _id: Types.ObjectId;
  username: string;
  age: number;
  hobbies: string[];
  popularityScore: number;
  createdAt: Date;
}

export interface CreateUserInput {
  username: string;
  age: number;
  hobbies?: string[];
}

export interface UpdateUserInput {
  username?: string;
  age?: number;
  hobbies?: string[];
}

export type UserUpdateData = UpdateUserInput & { popularityScore?: number };
