import { Goal, Task, Milestone, Project, Activity, Notification, User } from '@/types';

export const mockGoals: Goal[] = [
  { id: '1', title: 'Increase Revenue by 40%', description: 'Drive Q2 revenue growth through new enterprise clients', category: 'Financial', priority: 'high', status: 'in_progress', progress: 68, dueDate: '2025-06-30', createdAt: '2025-01-10' },
  { id: '2', title: 'Launch Mobile Application', description: 'Release iOS and Android apps to expand user base', category: 'Product', priority: 'high', status: 'in_progress', progress: 45, dueDate: '2025-05-15', createdAt: '2025-01-15' },
  { id: '3', title: 'Reduce Customer Churn', description: 'Implement retention strategies to reduce churn below 5%', category: 'Growth', priority: 'medium', status: 'in_progress', progress: 82, dueDate: '2025-04-30', createdAt: '2025-02-01' },
  { id: '4', title: 'Expand Team to 50 Members', description: 'Hire 15 new engineers and 5 sales representatives', category: 'HR', priority: 'medium', status: 'not_started', progress: 20, dueDate: '2025-08-31', createdAt: '2025-02-10' },
  { id: '5', title: 'Achieve SOC 2 Compliance', description: 'Complete security audit and achieve SOC 2 Type II certification', category: 'Security', priority: 'high', status: 'in_progress', progress: 55, dueDate: '2025-07-15', createdAt: '2025-01-20' },
  { id: '6', title: 'Personal Fitness Goal', description: 'Run 5K three times a week, reach target weight', category: 'Health', priority: 'medium', status: 'completed', progress: 100, dueDate: '2025-03-31', createdAt: '2025-01-01' },
  { id: '7', title: 'Learn Machine Learning', description: 'Complete advanced ML course and build 3 projects', category: 'Education', priority: 'low', status: 'in_progress', progress: 30, dueDate: '2025-09-30', createdAt: '2025-02-15' },
  { id: '8', title: 'Publish Research Paper', description: 'Submit paper on impact metrics methodology to journal', category: 'Research', priority: 'high', status: 'paused', progress: 65, dueDate: '2025-06-01', createdAt: '2025-01-05' },
];

export const mockTasks: Task[] = [
  { id: '1', title: 'Design new onboarding flow', description: 'Redesign user onboarding to improve activation rate', status: 'in_progress', priority: 'high', assignee: 'Alex Johnson', dueDate: '2025-04-20', projectId: '1', createdAt: '2025-03-15' },
  { id: '2', title: 'API rate limiting implementation', description: 'Add rate limiting middleware to all public endpoints', status: 'todo', priority: 'high', assignee: 'Sarah Mitchell', dueDate: '2025-04-25', projectId: '1', createdAt: '2025-03-20' },
  { id: '3', title: 'Write unit tests for auth module', description: 'Achieve 90% test coverage for authentication service', status: 'review', priority: 'medium', assignee: 'James Lee', dueDate: '2025-04-18', projectId: '2', createdAt: '2025-03-10' },
  { id: '4', title: 'Create marketing landing page', description: 'Build high-converting landing page for Q2 campaign', status: 'done', priority: 'high', assignee: 'Maria Garcia', dueDate: '2025-04-10', projectId: '2', createdAt: '2025-03-05' },
  { id: '5', title: 'Database query optimization', description: 'Optimize slow queries affecting dashboard load time', status: 'in_progress', priority: 'medium', assignee: 'Alex Johnson', dueDate: '2025-04-22', projectId: '1', createdAt: '2025-03-18' },
  { id: '6', title: 'Set up CI/CD pipeline', description: 'Automate build, test, and deployment workflow', status: 'todo', priority: 'low', assignee: 'Sarah Mitchell', dueDate: '2025-05-01', projectId: '3', createdAt: '2025-03-22' },
  { id: '7', title: 'Conduct user interviews', description: 'Interview 20 users for product feedback research', status: 'done', priority: 'medium', assignee: 'Maria Garcia', dueDate: '2025-04-08', projectId: '3', createdAt: '2025-03-08' },
  { id: '8', title: 'Update privacy policy', description: 'Review and update privacy policy for GDPR compliance', status: 'review', priority: 'high', assignee: 'James Lee', dueDate: '2025-04-15', projectId: '2', createdAt: '2025-03-12' },
];

export const mockMilestones: Milestone[] = [
  { id: '1', title: 'Beta Launch', description: 'Launch beta version to 500 selected users', dueDate: '2025-04-30', status: 'in_progress', progress: 75, projectId: '1' },
  { id: '2', title: 'Public Release v1.0', description: 'Full public release with all core features', dueDate: '2025-06-15', status: 'upcoming', progress: 30, projectId: '1' },
  { id: '3', title: 'Enterprise Features Complete', description: 'Complete SSO, audit logs, and team management', dueDate: '2025-07-31', status: 'upcoming', progress: 15, projectId: '1' },
  { id: '4', title: 'Performance Baseline', description: 'Achieve <200ms API response time at p95', dueDate: '2025-04-20', status: 'completed', progress: 100, projectId: '2' },
  { id: '5', title: 'Security Audit Complete', description: 'External security audit and penetration testing', dueDate: '2025-05-30', status: 'in_progress', progress: 55, projectId: '2' },
];

export const mockProjects: Project[] = [
  { id: '1', name: 'Impactor Platform v2', description: 'Major platform overhaul with new analytics engine and mobile apps', status: 'active', progress: 62, members: 8, startDate: '2025-01-15', endDate: '2025-07-30', budget: '$280,000', managerId: '3' },
  { id: '2', name: 'Enterprise Integration Suite', description: 'Build integrations with Salesforce, HubSpot, and Slack', status: 'active', progress: 38, members: 5, startDate: '2025-02-01', endDate: '2025-06-30', budget: '$150,000', managerId: '3' },
  { id: '3', name: 'Mobile App Launch', description: 'Native iOS and Android applications for field teams', status: 'planning', progress: 18, members: 6, startDate: '2025-03-01', endDate: '2025-09-15', budget: '$200,000', managerId: '3' },
  { id: '4', name: 'Data Analytics Dashboard', description: 'Advanced analytics and reporting for enterprise clients', status: 'active', progress: 80, members: 4, startDate: '2024-11-01', endDate: '2025-04-30', budget: '$95,000', managerId: '3' },
  { id: '5', name: 'Security & Compliance', description: 'SOC 2 Type II certification and GDPR compliance', status: 'active', progress: 55, members: 3, startDate: '2025-01-01', endDate: '2025-08-31', budget: '$75,000', managerId: '3' },
];

export const mockActivities: Activity[] = [
  { id: '1', type: 'Goal Progress', description: 'Updated Revenue Growth goal from 60% to 68%', duration: 45, date: '2025-04-05', impact: 8, userId: '1' },
  { id: '2', type: 'Team Meeting', description: 'Weekly sync with product and engineering teams', duration: 60, date: '2025-04-04', impact: 6, userId: '1' },
  { id: '3', type: 'Report Submitted', description: 'Q1 Impact Report submitted to board', duration: 120, date: '2025-04-03', impact: 9, userId: '1' },
  { id: '4', type: 'Training', description: 'Completed advanced analytics certification', duration: 180, date: '2025-04-02', impact: 7, userId: '1' },
  { id: '5', type: 'Client Call', description: 'Discovery call with Zenith Corp — potential enterprise deal', duration: 30, date: '2025-04-01', impact: 9, userId: '1' },
  { id: '6', type: 'Deep Work', description: 'Architecture review for new data pipeline', duration: 90, date: '2025-03-31', impact: 8, userId: '1' },
  { id: '7', type: 'Goal Completed', description: 'Fitness goal reached — 5K run streak maintained', duration: 30, date: '2025-03-30', impact: 10, userId: '1' },
];

export const mockNotifications: Notification[] = [
  { id: '1', title: 'Goal Milestone Reached', message: 'Your "Increase Revenue" goal has reached 68% completion!', type: 'success', read: false, createdAt: '2025-04-06T09:15:00Z' },
  { id: '2', title: 'Task Due Soon', message: 'Task "Design new onboarding flow" is due in 2 days.', type: 'warning', read: false, createdAt: '2025-04-06T08:30:00Z' },
  { id: '3', title: 'New Team Member', message: 'James Lee has joined your organization workspace.', type: 'info', read: false, createdAt: '2025-04-05T14:20:00Z' },
  { id: '4', title: 'Report Ready', message: 'Your Q1 Analytics Report is ready to download.', type: 'success', read: true, createdAt: '2025-04-05T10:00:00Z' },
  { id: '5', title: 'Security Alert', message: 'Unusual login detected from new IP address.', type: 'error', read: true, createdAt: '2025-04-04T22:45:00Z' },
  { id: '6', title: 'Milestone Completed', message: 'Beta Launch milestone has been marked complete.', type: 'success', read: true, createdAt: '2025-04-04T16:30:00Z' },
  { id: '7', title: 'Subscription Renewal', message: 'Your Pro plan renews in 7 days. Review billing details.', type: 'info', read: true, createdAt: '2025-04-03T09:00:00Z' },
];

export const mockTeamMembers: User[] = [
  { id: 't1', name: 'James Lee', email: 'james@apex.io', role: 'individual', organization: 'Apex Solutions', joinedAt: '2024-03-10', status: 'active' },
  { id: 't2', name: 'Maria Garcia', email: 'maria@apex.io', role: 'individual', organization: 'Apex Solutions', joinedAt: '2024-04-05', status: 'active' },
  { id: 't3', name: 'David Chen', email: 'david@apex.io', role: 'manager', organization: 'Apex Solutions', joinedAt: '2024-02-20', status: 'active' },
  { id: 't4', name: 'Emma Wilson', email: 'emma@apex.io', role: 'individual', organization: 'Apex Solutions', joinedAt: '2024-05-01', status: 'active' },
  { id: 't5', name: 'Ryan Thompson', email: 'ryan@apex.io', role: 'individual', organization: 'Apex Solutions', joinedAt: '2024-06-15', status: 'inactive' },
  { id: 't6', name: 'Priya Patel', email: 'priya@apex.io', role: 'manager', organization: 'Apex Solutions', joinedAt: '2024-01-30', status: 'active' },
];

export const analyticsData = {
  goalsOverTime: [
    { month: 'Oct', completed: 3, created: 5 },
    { month: 'Nov', completed: 5, created: 7 },
    { month: 'Dec', completed: 4, created: 6 },
    { month: 'Jan', completed: 7, created: 8 },
    { month: 'Feb', completed: 6, created: 9 },
    { month: 'Mar', completed: 8, created: 10 },
    { month: 'Apr', completed: 5, created: 6 },
  ],
  impactScore: [
    { month: 'Oct', score: 62 },
    { month: 'Nov', score: 68 },
    { month: 'Dec', score: 65 },
    { month: 'Jan', score: 74 },
    { month: 'Feb', score: 79 },
    { month: 'Mar', score: 85 },
    { month: 'Apr', score: 88 },
  ],
  taskCompletion: [
    { week: 'W1', rate: 72 },
    { week: 'W2', rate: 68 },
    { week: 'W3', rate: 81 },
    { week: 'W4', rate: 76 },
    { week: 'W5', rate: 84 },
    { week: 'W6', rate: 90 },
  ],
  categoryBreakdown: [
    { name: 'Financial', value: 25 },
    { name: 'Product', value: 30 },
    { name: 'People', value: 20 },
    { name: 'Growth', value: 15 },
    { name: 'Other', value: 10 },
  ],
};
