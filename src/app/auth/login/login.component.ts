import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [  
    MatFormFieldModule,
    MatInputModule,
    MatCardModule,
    ReactiveFormsModule,NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  loginForm:FormGroup;
  isSubmitted:boolean = false

  constructor(private fb:FormBuilder,private auth: AuthService, private router: Router){
    this.loginForm = this.fb.group({
      email:['',[Validators.required,Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)]],
      password:['',[Validators.required,Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/)]],
    })
  }



  onSubmit(){
    this.isSubmitted = true;
    // this.router.navigate(['/admin/dashboard']);
    this.auth.login(this.loginForm.value).subscribe({
      next: () => this.router.navigate(['/admin/dashboard']),
      // error: () => alert('Invalid credentials')
    });
   }

  }


