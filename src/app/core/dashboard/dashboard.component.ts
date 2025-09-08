import { Component } from '@angular/core';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

    email:any;

  constructor(private auth: AuthService, private router: Router) {
     this.email = this.auth.getUserEmail();
  }
 
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
