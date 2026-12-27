import { Routes } from '@angular/router';
import { TicketList } from './ticket-list';
import { TicketForm } from './ticket-form';

export const routes: Routes = [
  { path: '', component: TicketList },
  { path: 'new', component: TicketForm },
  { path: 'tickets/:id', component: TicketForm }
];
