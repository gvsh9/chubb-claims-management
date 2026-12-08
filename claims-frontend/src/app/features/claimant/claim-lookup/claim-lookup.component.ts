import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-claim-lookup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './claim-lookup.component.html'
})
export class ClaimLookupComponent {
  @Input() email = '';
  @Output() emailChange = new EventEmitter<string>();
  @Output() search = new EventEmitter<string>();
}
