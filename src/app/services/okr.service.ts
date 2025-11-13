import { Injectable, signal, computed } from '@angular/core';
import { Mission, Period, Team, Employee, Role } from '../models/okr.model';
import { mockMissions, mockPeriods, mockTeams, mockEmployees, mockRoles } from '../data/mock-data';

@Injectable({
  providedIn: 'root'
})
export class OkrService {
  missions = signal<Mission[]>(mockMissions);
  periods = signal<Period[]>(mockPeriods);
  teams = signal<Team[]>(mockTeams);
  employees = signal<Employee[]>(mockEmployees);
  roles = signal<Role[]>(mockRoles);

  // Computed: Active Period
  activePeriod = computed(() => 
    this.periods().find(p => p.isActive)
  );

  // Period Methods
  addPeriod(period: Period) {
    this.periods.update(periods => [...periods, period]);
  }

  updatePeriod(id: string, period: Partial<Period>) {
    this.periods.update(periods => 
      periods.map(p => p.id === id ? { ...p, ...period } : p)
    );
  }

  deletePeriod(id: string) {
    this.periods.update(periods => periods.filter(p => p.id !== id));
  }

  setActivePeriod(id: string) {
    this.periods.update(periods =>
      periods.map(p => ({ ...p, isActive: p.id === id }))
    );
  }

  // Mission Methods
  addMission(mission: Mission) {
    this.missions.update(missions => [...missions, mission]);
  }

  updateMission(id: string, mission: Partial<Mission>) {
    this.missions.update(missions => 
      missions.map(m => m.id === id ? { ...m, ...mission } : m)
    );
  }

  deleteMission(id: string) {
    this.missions.update(missions => missions.filter(m => m.id !== id));
  }

  getMissionsByPeriod(periodId: string) {
    return this.missions().filter(m => m.periodId === periodId);
  }

  // Team Methods
  addTeam(team: Team) {
    this.teams.update(teams => [...teams, team]);
  }

  updateTeam(id: string, team: Partial<Team>) {
    this.teams.update(teams => 
      teams.map(t => t.id === id ? { ...t, ...team } : t)
    );
  }

  deleteTeam(id: string) {
    this.teams.update(teams => teams.filter(t => t.id !== id));
  }

  // Employee Methods
  addEmployee(employee: Employee) {
    this.employees.update(emps => [...emps, employee]);
  }

  updateEmployee(id: string, employee: Partial<Employee>) {
    this.employees.update(emps => 
      emps.map(e => e.id === id ? { ...e, ...employee } : e)
    );
  }

  deleteEmployee(id: string) {
    this.employees.update(emps => emps.filter(e => e.id !== id));
  }

  // Role Methods
  addRole(role: Role) {
    this.roles.update(roles => [...roles, role]);
  }

  updateRole(id: string, role: Partial<Role>) {
    this.roles.update(roles => 
      roles.map(r => r.id === id ? { ...r, ...role } : r)
    );
  }

  deleteRole(id: string) {
    this.roles.update(roles => roles.filter(r => r.id !== id));
  }
}
