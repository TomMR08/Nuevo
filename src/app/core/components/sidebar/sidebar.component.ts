import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  // Signals para controlar qué menús están abiertos
  isTimeReportOpen = signal(true);
  isConfigOpen = signal(false);
  isReportesOpen = signal(false);

  toggleTimeReport() {
    this.isTimeReportOpen.update(v => !v);
  }

  toggleConfig() {
    this.isConfigOpen.update(v => !v);
  }

  toggleReportes() {
    this.isReportesOpen.update(v => !v);
  }
}
