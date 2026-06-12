import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PollService } from '../../services/poll';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-dashboard.html',
  styleUrls: ['./user-dashboard.scss']
})
export class UserDashboardComponent implements OnInit {
  authService = inject(AuthService);
  pollService = inject(PollService);
  cdr = inject(ChangeDetectorRef);

  teams: any[] = [];
  hasVoted = false;
  isPublic = false;
  voteError = '';
  winner: any = null;

  ngOnInit() {
    this.loadTeams();
  }

  loadTeams() {
    this.pollService.getStatus().subscribe({
      next: (status) => {
        this.isPublic = status.isPublic;
        this.pollService.getTeams().subscribe({
          next: (data) => {
            this.teams = data;
            
            // Calculate winner if public
            if (this.isPublic && this.teams.length > 0) {
              const maxVotes = Math.max(...this.teams.map(t => t.voteCount));
              if (maxVotes > 0) {
                this.winner = this.teams.find(t => t.voteCount === maxVotes);
              }
            }
            this.cdr.detectChanges();
          }
        });
      }
    });
  }

  castVote(teamId: number) {
    if (this.hasVoted) return;

    this.pollService.vote(teamId).subscribe({
      next: (res: any) => {
        alert(res.message);
        this.hasVoted = true;
        this.loadTeams();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.voteError = err.error?.message || 'Failed to cast vote.';
        if (this.voteError.includes('already voted')) {
          this.hasVoted = true;
        }
        this.cdr.detectChanges();
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}
