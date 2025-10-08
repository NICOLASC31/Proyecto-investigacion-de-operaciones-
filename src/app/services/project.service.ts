import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private projects: Project[] = [
    {
      id: 1,
      title: 'Sistema de riego automatizado',
      author: 'Juana Ortiz',
      category: 'Ingeniería',
      year: 2024,
      abstract: 'Proyecto sobre sensores de humedad y automatización de riego.'
    },
    {
      id: 2,
      title: 'Plataforma e-learning FET',
      author: 'Nicolas Salas',
      category: 'Software',
      year: 2025,
      abstract: 'Plataforma digital para gestionar cursos y proyectos estudiantiles.'
    }
  ];

  getProjects(): Project[] {
    return this.projects;
  }

  addProject(p: Project) {
    p.id = this.projects.length ? Math.max(...this.projects.map(x => x.id)) + 1 : 1;
    this.projects.push(p);
  }

}
