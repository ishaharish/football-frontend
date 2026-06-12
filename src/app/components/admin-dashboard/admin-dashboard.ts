import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PollService } from '../../services/poll';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.scss']
})
export class AdminDashboardComponent implements OnInit {
  authService = inject(AuthService);
  pollService = inject(PollService);
  fb = inject(FormBuilder);
  cdr = inject(ChangeDetectorRef);

  teams: any[] = [];
  teamForm: FormGroup;
  isPublic = false;
  isLoading = false;
  winner: any = null;

  constructor() {
    this.teamForm = this.fb.group({
      teamName: ['', Validators.required],
      logoUrl: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadStatus();
  }

  loadStatus() {
    this.pollService.getStatus().subscribe({
      next: (status) => {
        this.isPublic = status.isPublic;
        this.loadTeams();
      }
    });
  }

  loadTeams() {
    this.pollService.getAdminTeams().subscribe({
      next: (data) => {
        this.teams = data;
        
        // Calculate winner if public
        if (this.isPublic && this.teams.length > 0) {
          const maxVotes = Math.max(...this.teams.map(t => t.voteCount));
          if (maxVotes > 0) {
            this.winner = this.teams.find(t => t.voteCount === maxVotes);
          }
        } else {
          this.winner = null;
        }

        this.cdr.detectChanges();
      }
    });
  }

  addTeam() {
    if (this.teamForm.invalid) return;
    this.isLoading = true;
    this.pollService.addTeam(this.teamForm.value).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.teams.push(res);
        this.teamForm.reset();
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  deleteTeam(id: number) {
    if(confirm('Are you sure you want to delete this team?')) {
      this.pollService.deleteTeam(id).subscribe({
        next: () => {
           this.teams = this.teams.filter(t => t.id !== id);
           this.cdr.detectChanges();
        }
      });
    }
  }

  toggleResults() {
    this.pollService.toggleResults().subscribe({
      next: (res: any) => {
        alert(res.message);
        // Reload status and teams to recalculate winner correctly
        this.loadStatus();
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}
