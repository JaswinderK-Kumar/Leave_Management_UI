import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { Auth } from '../../../services/auth';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  loginForm!: FormGroup;

  constructor(private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {    
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.authService.login(this.loginForm.value)
      .subscribe({
        next: (res: any) => {
          this.authService.saveToken(res.token);
          const role = this.authService.getUserRole();
          if (role === 'Admin')
            this.router.navigate(['/admin']);
          else
            this.router.navigate(['/employee']);
        },
        error: () => alert('Invalid credentials')
      });
  }

  register() {
  this.router.navigate(['/auth/register']);
}
}
