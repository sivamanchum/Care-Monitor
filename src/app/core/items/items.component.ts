import { Component } from '@angular/core';
import { ServicesService } from '../services.service';
import { AuthService } from '../../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [],
  templateUrl: './items.component.html',
  styleUrl: './items.component.scss'
})
export class ItemsComponent {
 items: any[] = [];

  constructor(private service: ServicesService, private auth:AuthService,private router:Router) {
    this.items = this.service.getItems();
  }
   logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
