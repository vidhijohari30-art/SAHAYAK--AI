import { Router } from 'express';
import {
  getOrganizations,
  searchOrganizations,
  getOrganizationById
} from '../controllers/organizationController.js';

const router = Router();

router.get('/', getOrganizations);
router.get('/search', searchOrganizations);
router.get('/:id', getOrganizationById);

export default router;
