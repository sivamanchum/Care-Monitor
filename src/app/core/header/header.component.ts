import { Component } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../auth/auth.service';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
email:any;
  constructor(private auth_service:AuthService,private router:Router){
     this.email = this.auth_service.getUserEmail();
  }

  logout(){
    this.auth_service.logout();
    this.router.navigate(['/login'])
  }
}
