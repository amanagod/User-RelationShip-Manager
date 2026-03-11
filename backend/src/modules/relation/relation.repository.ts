import { Relation } from './relation.model';
import { IRelation } from './relation.types';

export class RelationRepository {
  async findAll(): Promise<IRelation[]> {
    return Relation.find();
  }

  async findByUser(userId: string): Promise<IRelation[]> {
    return Relation.find({ $or: [{ from: userId }, { to: userId }] });
  }

  async countByUser(userId: string): Promise<number> {
    return Relation.countDocuments({ $or: [{ from: userId }, { to: userId }] });
  }

  async create(fromId: string, toId: string): Promise<IRelation> {
    const [from, to] = [fromId, toId].sort();
    return Relation.create({ from, to });
  }

  async delete(fromId: string, toId: string): Promise<IRelation | null> {
    const [from, to] = [fromId, toId].sort();
    return Relation.findOneAndDelete({ from, to });
  }

  async exists(fromId: string, toId: string): Promise<IRelation | null> {
    const [from, to] = [fromId, toId].sort();
    return Relation.findOne({ from, to });
  }

  async deleteAllForUser(userId: string): Promise<number> {
    const result = await Relation.deleteMany({
      $or: [{ from: userId }, { to: userId }],
    });
    return result.deletedCount;
  }
}

export const relationRepository = new RelationRepository();
