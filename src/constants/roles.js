export const ROLES = Object.freeze({
  ADMINISTRATOR: 'ADMINISTRATOR',
  STUDENT: 'STUDENT',
  FACULTY: 'FACULTY',
})

export const ROLE_META = Object.freeze({
  [ROLES.ADMINISTRATOR]: {
    label: 'Administrator',
    description:
      'Manage system users, configurations, records, and system-wide activities.',
    icon: 'shield',
    iconClass: 'admin',
    buttonVariant: 'l',
    loginRoute: '/login/admin',
    loginName: 'admin-login',
    dashboardRoute: '/admin/dashboard',
    dashboardName: 'admin-dashboard',
  },
  [ROLES.STUDENT]: {
    label: 'Student',
    description:
      'Access your student dashboard, information, and available system features.',
    icon: 'cap',
    iconClass: 'student',
    buttonVariant: '',
    loginRoute: '/login/student',
    loginName: 'student-login',
    dashboardRoute: '/student/dashboard',
    dashboardName: 'student-dashboard',
  },
  [ROLES.FACULTY]: {
    label: 'Faculty',
    description:
      'Access faculty tools, student-related information, and academic functions.',
    icon: 'book',
    iconClass: 'faculty',
    buttonVariant: '',
    loginRoute: '/login/faculty',
    loginName: 'faculty-login',
    dashboardRoute: '/faculty/dashboard',
    dashboardName: 'faculty-dashboard',
  },
})

export const ROLE_ORDER = [
  ROLES.ADMINISTRATOR,
  ROLES.STUDENT,
  ROLES.FACULTY,
]

export function roleMeta(role) {
  return ROLE_META[role] || null
}

export function loginNameForRole(role) {
  return ROLE_META[role]?.loginName || 'role-select'
}

export function dashboardNameForRole(role) {
  return ROLE_META[role]?.dashboardName || 'role-select'
}

export function dashboardRouteForRole(role) {
  return ROLE_META[role]?.dashboardRoute || '/select-role'
}
