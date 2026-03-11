import { Request, Response, NextFunction } from 'express';
import { relationService } from './relation.service';
import { sendResponse } from '../../shared/utils/responseHelper';

export class RelationController {
  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId } = req.body;
      const relation = await relationService.createRelation(fromId, toId);
      sendResponse(res, { status: 201, data: relation, message: 'Relation created' });
    } catch (err) {
      next(err);
    }
  }

  async remove(req: Request, res: Response, next: NextFunction) {
    try {
      const { fromId, toId } = req.body;
      const relation = await relationService.removeRelation(fromId, toId);
      sendResponse(res, { data: relation, message: 'Relation removed' });
    } catch (err) {
      next(err);
    }
  }
}

export const relationController = new RelationController();
