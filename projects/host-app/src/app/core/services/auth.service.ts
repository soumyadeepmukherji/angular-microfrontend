import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class AuthService {
    users: any[] = JSON.parse (localStorage.getItem('USER') || '[]')

    storeUser(payload: any){
        const existingUser = this.users.find(u => u.email === payload.email)
        if(existingUser){
            return false
        }
        this.users.push(payload)
        localStorage.setItem('USER',JSON.stringify(this.users))
        return true
    }

    getUser(){
        return JSON.parse(localStorage.getItem('USER') || '[]')
    }

    login(email: string, password: string): boolean{
        const success = this.users.find((user: any) => user.email === email && user.password === password)
        if(success){
            sessionStorage.setItem('isLoggedIn','true')
        }
        
        return success
    }

    isLoggedIn(): boolean {
        return sessionStorage.getItem('isLoggedIn') === 'true'
    }

    logOut(){
        sessionStorage.removeItem('isLoggedIn')
    }
}
