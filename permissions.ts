
import { UserRole, PageId, ActionType } from './types';

interface RolePermissions {
  allowedPages: PageId[];
  allowedActions: ActionType[];
}

const PERMISSIONS: Record<UserRole, RolePermissions> = {
  [UserRole.PROJECT_DIRECTOR]: {
    allowedPages: ['dashboard', 'gantt', 'projects', 'impact', 'map', 'checklist', 'risks', 'docs', 'fpic', 'financials'],
    allowedActions: ['create', 'edit', 'delete', 'view_sensitive']
  },
  [UserRole.EXECUTIVE]: {
    allowedPages: ['dashboard', 'gantt', 'projects', 'impact', 'map', 'risks', 'financials'],
    allowedActions: ['view_sensitive'] // Read Only, but can see money
  },
  [UserRole.STAKEHOLDER]: {
    allowedPages: ['dashboard', 'projects', 'impact', 'map', 'fpic'],
    allowedActions: [] // Strictly Read Only, No Financials
  },
  [UserRole.FIELD_OFFICER]: {
    allowedPages: ['impact', 'checklist', 'fpic', 'map', 'docs'],
    allowedActions: ['create', 'edit'] // Operational, no delete, no financials
  }
};

export const canViewPage = (role: UserRole, page: PageId): boolean => {
  return PERMISSIONS[role].allowedPages.includes(page);
};

export const canPerformAction = (role: UserRole, action: ActionType): boolean => {
  return PERMISSIONS[role].allowedActions.includes(action);
};
