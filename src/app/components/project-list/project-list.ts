import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-list.html',
  styleUrls: ['./project-list.scss']
})
export class ProjectListComponent {
  projects = [
    {
      title: 'Sistema de riego automatizado',
      author: 'Juana Ortiz',
      year: 2024,
      description: 'Proyecto sobre sensores de humedad y automatización de riego.',
      category: 'Ingeniería'
    },
    {
      title: 'Plataforma e-learning FET',
      author: 'Nicolás Salas',
      year: 2025,
      description: 'Plataforma digital para gestionar cursos y proyectos estudiantiles.',
      category: 'Software'
    }
  ];
}

