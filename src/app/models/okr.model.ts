export interface Period {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  owner: string;
  team: string;
  status: 'todo' | 'in-progress' | 'done';
  dueDate: Date;
}

export interface KeyResult {
  id: string;
  title: string;
  progress: number;
  owner: string;
  team: string;
  startDate: Date;
  endDate: Date;
  priority: number;
  notes: string;
  status: 'on-track' | 'at-risk' | 'behind';
  activities: Activity[];
}

export interface Objective {
  id: string;
  title: string;
  description: string;
  owner: string;
  team: string;
  startDate: Date;
  endDate: Date;
  priority: number;
  keyResults: KeyResult[];
  progress: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  periodId: string;
  objectives: Objective[];
  progress: number;
}

export interface Team {
  id: string;
  name: string;
  leader: string;
  memberCount: number;
  completionRate: number;
  members: string[];
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: string;
  team: string;
  status: 'active' | 'inactive';
  avatar?: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: {
    createOKR: boolean;
    deleteOKR: boolean;
    viewReports: boolean;
    managePersonnel: boolean;
    manageTeams: boolean;
  };
}

export interface Settings {
  theme: 'light' | 'dark';
  language: 'tr' | 'en';
  notifications: boolean;
}
