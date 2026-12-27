import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Ticket, TicketService } from './ticket.service';

@Component({
  selector: 'app-ticket-list',
  imports: [FormsModule, RouterLink, DatePipe],
  template: `
    <div class="bar">
      <input aria-label="Search titles" placeholder="Search titles"
             [(ngModel)]="search" (ngModelChange)="load()">
      <select aria-label="Status" [(ngModel)]="status" (ngModelChange)="load()">
        <option value="">All statuses</option>
        <option value="Open">Open</option>
        <option value="InProgress">In progress</option>
        <option value="Closed">Closed</option>
      </select>
    </div>
    @if (error()) { <p role="alert">{{ error() }}</p> }
    @for (t of tickets(); track t.id) {
      <a class="row" [class]="t.priority" [routerLink]="['/tickets', t.id]">
        <strong>#{{ t.id }} {{ t.title }}</strong>
        <span>{{ t.priority }} priority, {{ t.status }}, {{ t.createdAt | date: 'mediumDate' }}</span>
      </a>
    } @empty { <p>No tickets to show. Create one with “New ticket”.</p> }
  `
})
export class TicketList {
  private service = inject(TicketService);
  tickets = signal<Ticket[]>([]);
  error = signal('');
  search = '';
  status = '';

  constructor() { this.load(); }

  load() {
    this.service.list(this.search, this.status).subscribe({
      next: t => { this.tickets.set(t); this.error.set(''); },
      error: () => this.error.set('Could not load tickets. Check that the API is running.')
    });
  }
}
