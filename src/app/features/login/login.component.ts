import { Component, OnInit } from '@angular/core';
// Importa FormBuilder, FormGroup y Validators para manejar el formulario reactivo
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../auth.service';
import { ErrorResponse } from '../../models/error-response.interface';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  // Define un FormGroup para el formulario de login
  constructor(
    private fb: FormBuilder, 
    private authService: AuthService,
    // Inyecta el Router para navegar a la página de inicio después del login exitoso
    private router: Router
  ){}

  form= this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });
  error: string = '';

  ngOnInit(): void {}

  login() {

    const body = {
      email: this.form.value.email,
      password: this.form.value.password,
      id_socket: 'angular',
      tipo_dispositivo: 'web',
      notification_token: 'token'
    };

    this.authService.login(body).subscribe({
      next: (resp) => {   
        const token = resp?.token;
        console.log('Usuario autenticado:', resp.user );
        if (token) {
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(resp.user));
          this.router.navigate(['/home']);
          
        }
      },

      error: (err: HttpErrorResponse) => {
        const errorResponse = err.error as ErrorResponse;
        this.error =
          errorResponse?.message ||
          errorResponse?.errors?.email?.[0] ||
          'Error desconocido';
      }
    });
  }

}
