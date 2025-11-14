import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./pages/dashboard.component').then(m => m.DashboardComponent)
  },
  { 
    path: 'okr', 
    loadComponent: () => import('./pages/okr-management.component').then(m => m.OkrManagementComponent)
  },
  { 
    path: 'my-performance', 
    loadComponent: () => import('./pages/my-performance.component').then(m => m.MyPerformanceComponent)
  },
  { 
    path: 'team-performance', 
    loadComponent: () => import('./pages/team-performance.component').then(m => m.TeamPerformanceComponent)
  },
  { 
    path: 'periods', 
    loadComponent: () => import('./pages/periods.component').then(m => m.PeriodsComponent)
  },
  { 
    path: 'teams', 
    loadComponent: () => import('./pages/teams.component').then(m => m.TeamsComponent)
  },
  { 
    path: 'employees', 
    loadComponent: () => import('./pages/employees.component').then(m => m.EmployeesComponent)
  },
  { 
    path: 'roles', 
    loadComponent: () => import('./pages/roles.component').then(m => m.RolesComponent)
  },
  { 
    path: 'reports', 
    loadComponent: () => import('./pages/reports.component').then(m => m.ReportsComponent)
  },
  { 
    path: 'settings', 
    loadComponent: () => import('./pages/settings.component').then(m => m.SettingsComponent)
  }
];
