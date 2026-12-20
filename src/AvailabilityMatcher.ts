export interface User {
  id: string;
  skills: string[];
  availability: number[]; // e.g., hours per week availability map
}

export interface Task {
  id: string;
  requiredSkills: string[];
  requiredHours: number[];
}

function coverage<T>(available:T[], required:T[]):number {
  const needs = [...new Set(required)];
  return needs.length ? needs.filter(x=>available.includes(x)).length / needs.length : 0;
}

export class AvailabilityMatcher {
  calculateScore(volunteer: User, task: Task): number {
    const skills=coverage(volunteer.skills,task.requiredSkills);
    const time=coverage(volunteer.availability,task.requiredHours);
    if(!task.requiredHours.length) return skills;
    if(!task.requiredSkills.length) return time;
    return .6*skills + .4*time;
  }
}
