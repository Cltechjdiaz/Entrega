import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

import { CustomValidators } from '@utils/validators';
import { RequestStatus } from '@models/request-status.model';
import { AuthService } from '@services/auth.service';

@Component({
  selector: 'app-register-form',
  templateUrl: './register-form.component.html',
})
export class RegisterFormComponent {

  formUser =this.formBuilder.nonNullable.group({
    email: ['', [Validators.email, Validators.required]],
  });

  form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required]],
    address: ['', [Validators.required]],
    email: ['', [Validators.email, Validators.required]],
    password: ['', [Validators.minLength(8), Validators.required]],
    confirmPassword: ['', [Validators.required]],
    documentType: [1, [Validators.required]],
  }, {
    validators: [ CustomValidators.MatchValidator('password', 'confirmPassword') ]
  });
  status: RequestStatus = 'init';
  statusUser: RequestStatus = 'init';
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  showPassword = false;
  showRegister = false;
  type = localStorage.getItem('type') || '1';

  documentType = [{ id: 1, name: "Usaquén" }, { id: 2, name: "Chapinero" }, { id: 3, name: "Santa Fe" }, { id: 4, name: "San Cristóbal" }, { id: 5, name: "San Usme" }, { id: 6, name: "San Tunjuelito" }, { id: 7, name: "Bosa" }, { id: 8, name: "Kennedy" }, { id: 9, name: "Fontibón" }];

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {}

  register() {
    if (this.form.valid) {
      this.status = 'loading';
      const { name, email, password } = this.form.getRawValue();
      this.authService.registersAndLogin(name, email, password)
      .subscribe({
        next: (response: any) => {
          this.status = 'success';
          this.router.navigate(['/app/boards']);         
        },
        error: (err) => {
          this.status = 'failed';         
        }});
    } else {
      this.form.markAllAsTouched();
    }
  }
  validateUser() {
    if (this.formUser.valid) {
    this.statusUser = 'loading';
    const { email } = this.formUser.getRawValue();
    this.authService.isavaliable(email)
    .subscribe({
      next: (response) => {
        this.statusUser = 'success';
        if(response.isAvailable){
          this.showRegister = true;
          this.form.controls.email.setValue(email)
        }else{
          this.router.navigate(['/login'],{ queryParams: { email }});    
        }            
      },
      error: (err) => {                               
        this.statusUser = 'failed';
      }});  

    }else{
      this.formUser.markAllAsTouched();
    }}  
}
