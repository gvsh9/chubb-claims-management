import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserRole } from '../../../models/claim.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app-header.component.html'
})
export class AppHeaderComponent {
  @Input({ required: true }) role!: UserRole;
  @Output() roleChange = new EventEmitter<UserRole>();
}
