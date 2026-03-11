import { Request, Response, NextFunction } from 'express';
import { userService } from './user.service';
import { sendResponse } from '../../shared/utils/responseHelper';

export class UserController {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const users = await userService.getAllUsers();
      sendResponse(res, { data: users, message: 'All users retrieved' });
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.getUserById(req.params.id);
      sendResponse(res, { data: user, message: 'User retrieved' });
    } catch (err) {
      next(err);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.createUser(req.body);
      sendResponse(res, { status: 201, data: user, message: 'User created' });
    } catch (err) {
      next(err);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.updateUser(req.params.id, req.body);
      sendResponse(res, { data: user, message: 'User updated & popularity recalculated' });
    } catch (err) {
      next(err);
    }
  }

  async addHobby(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.addHobby(req.params.id, req.body.hobby);
      sendResponse(res, { data: user, message: 'Hobby added successfully' });
    } catch (err) {
      next(err);
    }
  }

  async removeHobby(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.removeHobby(req.params.id, req.body.hobby);
      sendResponse(res, { data: user, message: 'Hobby removed successfully' });
    } catch (err) {
      next(err);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const user = await userService.deleteUser(req.params.id);
      sendResponse(res, { data: user, message: 'User deleted' });
    } catch (err) {
      next(err);
    }
  }
}

export const userController = new UserController();
