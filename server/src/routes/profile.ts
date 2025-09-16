import { Router, Request, Response } from 'express';
import { getMe, patchSettings, listProjects, createProject, getSettings, listConversations } from '../controllers/profile';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();

router.get('/profile/me', authMiddleware, getMe);

router.patch('/profile/settings', authMiddleware, patchSettings);

router.get('/profile/settings', authMiddleware, getSettings);

router.get('/profile/conversations', authMiddleware, listConversations)

router.get('/profile/projects', authMiddleware, listProjects);

router.post('/profile/projects', authMiddleware, createProject);

export default router;
