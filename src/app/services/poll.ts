import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class PollService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  
  private apiUrl = environment.apiUrl;

  private getHeaders() {
    return new HttpHeaders({
      'Authorization': `Bearer ${this.authService.getToken()}`
    });
  }

  // Admin Endpoints
  getAdminTeams() {
    return this.http.get<any[]>(`${this.apiUrl}/Admin/teams`, { headers: this.getHeaders() });
  }

  addTeam(teamData: any) {
    return this.http.post(`${this.apiUrl}/Admin/teams`, teamData, { headers: this.getHeaders() });
  }

  deleteTeam(teamId: number) {
    return this.http.delete(`${this.apiUrl}/Admin/teams/${teamId}`, { headers: this.getHeaders() });
  }

  toggleResults() {
    return this.http.post(`${this.apiUrl}/Admin/toggle-results`, {}, { headers: this.getHeaders() });
  }

  // User Endpoints
  getTeams() {
    return this.http.get<any[]>(`${this.apiUrl}/User/teams`); // Anonymous
  }

  getStatus() {
    return this.http.get<{isPublic: boolean}>(`${this.apiUrl}/User/status`);
  }

  vote(teamId: number) {
    return this.http.post(`${this.apiUrl}/User/vote`, { teamId }, { headers: this.getHeaders() });
  }
}
