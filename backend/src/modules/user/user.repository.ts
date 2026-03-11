import { User } from './user.model';
import { IUser, CreateUserInput, UserUpdateData } from './user.types';

export class UserRepository {
  async findAll(): Promise<IUser[]> {
    return User.find().sort({ createdAt: -1 });
  }

  async findById(id: string): Promise<IUser | null> {
    return User.findById(id);
  }

  async create(data: CreateUserInput & { popularityScore: number }): Promise<IUser> {
    return User.create(data);
  }

  async update(id: string, data: UserUpdateData): Promise<IUser | null> {
    return User.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async delete(id: string): Promise<IUser | null> {
    return User.findByIdAndDelete(id);
  }
}

export const userRepository = new UserRepository();
