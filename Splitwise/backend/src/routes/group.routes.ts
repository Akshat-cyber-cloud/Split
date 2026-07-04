import { Router } from 'express';
import { createGroup, listGroups, getGroup, updateGroup, addMember, removeMember, addManualMembers } from '../controllers/group.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validation.middleware';
import { CreateGroupSchema, AddMemberSchema, RemoveMemberSchema, AddManualMembersSchema } from '../validators/schemas';

const router = Router();

router.use(authenticate as any);

router.post('/', validateRequest(CreateGroupSchema), createGroup);
router.get('/', listGroups);
router.get('/:id', getGroup);
router.put('/:id', validateRequest(CreateGroupSchema), updateGroup);

// Member management
router.post('/:id/members', validateRequest(AddMemberSchema), addMember);
router.post('/:id/members/manual', validateRequest(AddManualMembersSchema), addManualMembers);
router.delete('/:id/members/:userId', validateRequest(RemoveMemberSchema), removeMember);

export default router;
