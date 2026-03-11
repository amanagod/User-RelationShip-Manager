import { Router } from 'express';
import { userController } from './user.controller';
import { validate } from '../../middleware/validate';
import {
  createUserSchema,
  updateUserSchema,
  addHobbySchema,
  removeHobbySchema,
  userIdParamSchema,
} from './user.validation';

const router = Router();

router.get('/', userController.getAll);
router.get('/:id', validate(userIdParamSchema), userController.getById);
router.post('/', validate(createUserSchema), userController.create);
router.put('/:id', validate(updateUserSchema), userController.update);
router.patch('/:id/hobbies', validate(addHobbySchema), userController.addHobby);
router.delete('/:id/hobbies', validate(removeHobbySchema), userController.removeHobby);
router.delete('/:id', validate(userIdParamSchema), userController.delete);

export default router;
