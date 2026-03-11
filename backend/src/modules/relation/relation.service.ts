import { relationRepository } from './relation.repository';
import { userRepository } from '../user/user.repository';
import { userService } from '../user/user.service';
import { IRelation } from './relation.types';
import { AppError } from '../../middleware/errorHandler';

export class RelationService {
  async getAllRelations(): Promise<IRelation[]> {
    return relationRepository.findAll();
  }

  async createRelation(fromId: string, toId: string): Promise<IRelation> {
    if (fromId === toId) {
      throw new AppError('Cannot create a relation with yourself', 409);
    }

    const [fromUser, toUser] = await Promise.all([
      userRepository.findById(fromId),
      userRepository.findById(toId),
    ]);
    if (!fromUser) throw new AppError('Source user not found', 404);
    if (!toUser) throw new AppError('Target user not found', 404);

    const existing = await relationRepository.exists(fromId, toId);
    if (existing) throw new AppError('Relation already exists', 409);

    const relation = await relationRepository.create(fromId, toId);

    await Promise.all([
      userService.recalculatePopularity(fromId),
      userService.recalculatePopularity(toId),
    ]);

    return relation;
  }

  async removeRelation(fromId: string, toId: string): Promise<IRelation> {
    const deleted = await relationRepository.delete(fromId, toId);
    if (!deleted) throw new AppError('Relation not found', 404);

    await Promise.all([
      userService.recalculatePopularity(fromId),
      userService.recalculatePopularity(toId),
    ]);

    return deleted;
  }
}

export const relationService = new RelationService();
