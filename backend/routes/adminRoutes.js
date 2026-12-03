import { Router } from 'express';
import { body } from 'express-validator';
import {
  getAdminDashboard,
  getAllRequests,
  updateRequestStatus,
  assignOrganization,
  getAllEscalations,
  updateEscalation,
  createOrganization,
  updateOrganization,
  deleteOrganization,
  verifyOrganization
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { requireAdmin } from '../middleware/adminMiddleware.js';

const router = Router();

router.use(protect, requireAdmin);

router.get('/dashboard', getAdminDashboard);
router.get('/requests', getAllRequests);
router.patch(
  '/requests/:id/status',
  [body('status').notEmpty().withMessage('Status is required.')],
  updateRequestStatus
);
router.patch('/requests/:id/assign', assignOrganization);

router.get('/escalations', getAllEscalations);
router.patch('/escalations/:id', updateEscalation);

router.post(
  '/organizations',
  [
    body('name').trim().notEmpty().withMessage('Organization name is required.'),
    body('description').trim().notEmpty().withMessage('Description is required.'),
    body('assistanceCategories').isArray({ min: 1 }).withMessage('At least one category is required.'),
    body('address').trim().notEmpty().withMessage('Address is required.'),
    body('city').trim().notEmpty().withMessage('City is required.'),
    body('state').trim().notEmpty().withMessage('State is required.'),
    body('contactNumber').trim().notEmpty().withMessage('Contact number is required.')
  ],
  createOrganization
);
router.put('/organizations/:id', updateOrganization);
router.delete('/organizations/:id', deleteOrganization);
router.patch('/organizations/:id/verify', verifyOrganization);

export default router;
