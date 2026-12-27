import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

export type Status = 'Open' | 'InProgress' | 'Closed';
export type Priority = 'Low' | 'Medium' | 'High';
export interface TicketInput {
  title: string; description: string; status: Status; priority: Priority;
}
export interface Ticket extends TicketInput { id: number; createdAt: string; }

@Injectable({ providedIn: 'root' })
export class TicketService {
  private http = inject(HttpClient);
  private url = '/api/tickets';

  list(search: string, status: string) {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (status) params = params.set('status', status);
    return this.http.get<Ticket[]>(this.url, { params });
  }
  get(id: string) { return this.http.get<Ticket>(`${this.url}/${id}`); }
  create(t: TicketInput) { return this.http.post<Ticket>(this.url, t); }
  update(id: string, t: TicketInput) { return this.http.put<void>(`${this.url}/${id}`, t); }
  delete(id: string) { return this.http.delete<void>(`${this.url}/${id}`); }
}
