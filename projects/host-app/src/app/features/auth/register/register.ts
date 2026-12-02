import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLinkWithHref } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { AuthService } from '../../../core/services/auth.service';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule,FloatLabelModule,InputTextModule,MessageModule, InputNumberModule,ButtonModule,ToastModule,RouterLinkWithHref],
  styleUrl: './register.css',
  templateUrl: './register.html',
  providers: [MessageService]
})
export class RegisterComponent implements OnInit{

  today = new Date()
  registrationForm: any

  hide: boolean = true;

  clickEvent(event: MouseEvent): void {
    this.hide = !this.hide;
    event.stopPropagation();
  }

  constructor(private fb: FormBuilder, private router: Router, private auth: AuthService, private toast: ToastService){}

  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      name: ['',[Validators.required,Validators.minLength(3)]],
      email: ['',[Validators.required,Validators.email]],
      phone: ['',[Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      password: ['',[Validators.required,Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,10}$/)]],
    })
  }

  onSubmit(){
    if(this.registrationForm.valid){
      const payload = this.registrationForm.value
      console.log(payload)
      this.auth.storeUser(payload)

      this.onReset()
      this.toast.showSuccess()
      this.router.navigate(['/login'])
    }
    else{
      this.registrationForm.markAllAsTouched()
    }
  }

  onReset(){
    this.registrationForm.reset();
    this.registrationForm.markAsPristine();
    this.registrationForm.markAsUntouched();
  }

}
