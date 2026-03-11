import { userRepository } from './user.repository';
import { relationRepository } from '../relation/relation.repository';
import { CreateUserInput, UpdateUserInput, IUser } from './user.types';
import { calculatePopularity } from '../../shared/utils/popularity';
import { AppError } from '../../middleware/errorHandler';

export class UserService {
  async getAllUsers(): Promise<IUser[]> {
    return userRepository.findAll();
  }

  async getUserById(id: string): Promise<IUser> {
    const user = await userRepository.findById(id);
    if (!user) throw new AppError('User not found', 404);
    return user;
  }

  async createUser(input: CreateUserInput): Promise<IUser> {
    const popularityScore = calculatePopularity({
      friendCount: 0,
      hobbyCount: input.hobbies?.length ?? 0,
    });
    return userRepository.create({
      username: input.username,
      age: input.age,
      hobbies: input.hobbies ?? [],
      popularityScore,
    });
  }

  async updateUser(id: string, input: UpdateUserInput): Promise<IUser> {
    const existing = await this.getUserById(id);

    const updatedHobbies = input.hobbies ?? existing.hobbies;
    const friendCount = await relationRepository.countByUser(id);
    const popularityScore = calculatePopularity({
      friendCount,
      hobbyCount: updatedHobbies.length,
    });

    const updated = await userRepository.update(id, { ...input, popularityScore });
    if (!updated) throw new AppError('Failed to update user', 500);
    return updated;
  }

  async addHobby(id: string, hobby: string): Promise<IUser> {
    const user = await this.getUserById(id);
    if (user.hobbies.includes(hobby)) {
      throw new AppError('User already has this hobby', 409);
    }
    const hobbies = [...user.hobbies, hobby];
    return this.updateUser(id, { hobbies });
  }

  async removeHobby(id: string, hobby: string): Promise<IUser> {
    const user = await this.getUserById(id);
    const hobbies = user.hobbies.filter((h) => h !== hobby);
    return this.updateUser(id, { hobbies });
  }

  async deleteUser(id: string): Promise<IUser> {
    const relations = await relationRepository.findByUser(id);
    if (relations.length > 0) {
      throw new AppError(
        'Cannot delete user with existing relations. Remove all relations first.',
        409,
        relations
      );
    }

    const deleted = await userRepository.delete(id);
    if (!deleted) throw new AppError('Failed to delete user', 500);
    return deleted;
  }

  async recalculatePopularity(userId: string): Promise<void> {
    const [user, friendCount] = await Promise.all([
      userRepository.findById(userId),
      relationRepository.countByUser(userId),
    ]);
    if (!user) return;

    const popularityScore = calculatePopularity({
      friendCount,
      hobbyCount: user.hobbies.length,
    });

    await userRepository.update(userId, { popularityScore });
  }
}

export const userService = new UserService();
