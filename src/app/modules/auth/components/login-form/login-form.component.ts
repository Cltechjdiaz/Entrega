import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { faIdCard, faEye, faEyeSlash, faIdCardClip, faPen, faLock } from '@fortawesome/free-solid-svg-icons';
import { AuthService } from '@services/auth.service';
import { RequestStatus } from '@models/request-status.model';
import{ DataService } from '@services/data.service';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html'
})
export class LoginFormComponent {

  form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.email, Validators.required]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    documentType: [1, [Validators.required]],
  });
  faIdCard = faIdCard;
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faIdCardClip = faIdCardClip;
  faPen = faPen;
  faLock = faLock;
  showPassword = false;
  status: RequestStatus = 'init';
  documentType = [{ id: 1, name: "Usuario" }, { id: 2, name: "Recolector" }, { id: 3, name: "Administrador" }];
 

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private route: ActivatedRoute,
    private dataService: DataService
  ) {
    this.route.queryParams.subscribe(params => {
      const email = params['email'];
      if (email) {
        this.form.controls.email.setValue(email)
      }
    });
  }

  onDocumentTypeChange(event: any) {
    localStorage.setItem('type', event.target.value.toString());
    this.dataService.seType(event.target.value.toString());
  }

  doLogin() {
    if (this.form.valid) {
      this.status = 'loading';
      const { email, password, documentType } = this.form.getRawValue();
      this.authService.login(email, password)
        .subscribe({
          next: (response: any) => {
            this.status = 'success';
            this.router.navigate(['/app']);
          },
          error: (err) => {
            this.status = 'failed';
          }
        });
    } else {
      this.form.markAllAsTouched();
    }
  }

}
