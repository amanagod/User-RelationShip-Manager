import { Router } from 'express';
import { relationController } from './relation.controller';
import { validate } from '../../middleware/validate';
import { createRelationSchema, removeRelationSchema } from './relation.validation';

const router = Router();

router.post('/', validate(createRelationSchema), relationController.create);
router.delete('/', validate(removeRelationSchema), relationController.remove);

export default router;
