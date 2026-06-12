import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PollService } from '../../services/poll';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './results.html',
  styleUrls: ['./results.scss']
})
export class ResultsComponent implements OnInit {
  authService = inject(AuthService);
  pollService = inject(PollService);
  cdr = inject(ChangeDetectorRef);

  teams: any[] = [];
  isPublic = false;
  winner: any = null;
  isAdmin = false;

  ngOnInit() {
    this.isAdmin = this.authService.userRole() === 'Admin';
    this.pollService.getStatus().subscribe({
      next: (status) => {
        this.isPublic = status.isPublic;
        if (this.isPublic || this.isAdmin) {
          this.loadTeams();
        } else {
          this.cdr.detectChanges();
        }
      }
    });
  }

  loadTeams() {
    const ob = this.isAdmin ? this.pollService.getAdminTeams() : this.pollService.getTeams();
    ob.subscribe({
      next: (data) => {
        this.teams = data;
        
        // Sort teams by vote count descending
        this.teams.sort((a: any, b: any) => b.voteCount - a.voteCount);

        if (this.teams.length > 0 && this.teams[0].voteCount > 0) {
          this.winner = this.teams[0];
        }
        
        this.cdr.detectChanges();
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}
