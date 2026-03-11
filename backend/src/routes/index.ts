import { Router } from 'express';
import userRoutes from '../modules/user/user.routes';
import relationRoutes from '../modules/relation/relation.routes';
import { userService } from '../modules/user/user.service';
import { relationService } from '../modules/relation/relation.service';
import { sendResponse } from '../shared/utils/responseHelper';

const router = Router();

router.use('/users', userRoutes);
router.use('/relations', relationRoutes);

router.get('/graph', async (_req, res, next) => {
  try {
    const [users, relations] = await Promise.all([
      userService.getAllUsers(),
      relationService.getAllRelations(),
    ]);
    sendResponse(res, { data: { users, relations }, message: 'Graph data retrieved' });
  } catch (err) {
    next(err);
  }
});

export default router;
