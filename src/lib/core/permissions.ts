export type Role = 'SUPERADMIN' | 'OWNER' | 'ADMIN' | 'MANAGER' | 'DOER';

export const PERMISSIONS_MATRIX = {
    SUPERADMIN: ['*'],
    OWNER: [
        'org.update', 'org.delete', 'org.billing', 'org.users.manage',
        'dept.create', 'dept.delete', 'audit.view'
    ],
    ADMIN: [
        'task.approve', 'staff.view', 'shift.manage', 'project.view_all',
        'report.view_org'
    ],
    MANAGER: [
        'task.create', 'task.assign', 'team.view', 'project.view_assigned',
        'report.view_team'
    ],
    DOER: [
        'task.view_assigned', 'task.update_status', 'timelog.create', 'chat.use'
    ]
};

export function hasPermission(role: Role, permission: string): boolean {
    const allowed = PERMISSIONS_MATRIX[role];
    if (!allowed) return false;
    if (allowed.includes('*')) return true;
    return allowed.includes(permission);
}
