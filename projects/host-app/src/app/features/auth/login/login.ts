import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLinkWithHref } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { LabelModule } from 'primeng/label';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { MessageModule } from 'primeng/message';

@Component({
  imports: [CardModule,ButtonModule,InputTextModule,LabelModule,RouterLinkWithHref,ReactiveFormsModule,MessageModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit{
  loginForm!: FormGroup
  constructor(private fb: FormBuilder, private auth: AuthService, private toaster: ToastService, private router: Router){}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      email: ['',[Validators.required,Validators.email]],
      password: ['',[Validators.required,Validators.minLength(8), Validators.maxLength(10)]]
    })
  }

  onLogin(){
    console.log('Click')
    if(this.loginForm.valid){
    const {email,password} = this.loginForm.value
    
    console.log(email)
    this.auth.login(email,password)
    this.toaster.showSuccess()
    this.router.navigate(['/home'])
    }
    else{
      this.loginForm.markAllAsTouched()
    }
    

  }
}
