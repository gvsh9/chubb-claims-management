import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dashboard } from '../../../models/claim.model';

@Component({
  selector: 'app-dashboard-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-stats.component.html'
})
export class DashboardStatsComponent {
  @Input() dashboard: Dashboard | null = null;
}
