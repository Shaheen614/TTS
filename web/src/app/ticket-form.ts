import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketInput, TicketService } from './ticket.service';

@Component({
  selector: 'app-ticket-form',
  imports: [FormsModule],
  template: `
    <h2>{{ id() ? 'Edit ticket #' + id() : 'New ticket' }}</h2>
    @if (!id() || loaded()) {
      <form #f="ngForm" (ngSubmit)="save()">
        <label>Title <input name="title" required maxlength="100" [(ngModel)]="model.title"></label>
        <label>Description <textarea name="description" rows="5" maxlength="2000" [(ngModel)]="model.description"></textarea></label>
        <label>Priority <select name="priority" [(ngModel)]="model.priority">
          <option>Low</option><option>Medium</option><option>High</option></select></label>
        @if (id()) {
          <label>Status <select name="status" [(ngModel)]="model.status">
            <option value="Open">Open</option><option value="InProgress">In progress</option>
            <option value="Closed">Closed</option></select></label>
        }
        @if (error()) { <p role="alert">{{ error() }}</p> }
        <button [disabled]="f.invalid">Save ticket</button>
        @if (id()) { <button type="button" (click)="remove()">{{ confirming() ? 'Confirm delete' : 'Delete ticket' }}</button> }
      </form>
    } @else if (error()) { <p role="alert">{{ error() }}</p> }
  `
})
export class TicketForm implements OnInit {
  private service = inject(TicketService);
  private router = inject(Router);
  id = input<string>();
  error = signal('');
  confirming = signal(false);
  model: TicketInput = { title: '', description: '', priority: 'Medium', status: 'Open' };
  loaded = signal(false);

  ngOnInit() {
    const id = this.id();
    if (id) this.service.get(id).subscribe({
      next: t => { this.model = { ...t }; this.loaded.set(true); },
      error: () => this.error.set('Could not load this ticket.')
    });
  }

  save() {
    const id = this.id();
    const done = {
      next: () => this.router.navigateByUrl('/'),
      error: () => this.error.set('Could not save. Check the fields and the API.')
    };
    if (id) this.service.update(id, this.model).subscribe(done);
    else this.service.create(this.model).subscribe(done);
  }

  remove() {
    if (!this.confirming()) return this.confirming.set(true);
    this.service.delete(this.id()!).subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: () => this.error.set('Could not delete this ticket.')
    });
  }
}
