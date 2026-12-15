import { Component } from '@angular/core';
import { HttpServiceService } from '../../../../core/services/http-service.service';

@Component({
  selector: 'app-login-page',
  imports: [],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.css'
})
export class LoginPageComponent {
  constructor(private readonly httpClient: HttpServiceService){

  }
  username: string = '';
  password: string = '';
  loginData: any = {}; 
    login(){
      this.httpClient.httpPost({username: this.username, password: this.password},"https://localhost:7202/api/login/login").subscribe(
        (resp :any) =>{
          if(resp){
          sessionStorage.setItem("jwtToken",resp.data);
          }
        }
      );
    }
    createUser(){
      this.httpClient.httpPost({username: this.username, password: this.password},"https://localhost:7202/api/login/createUser").subscribe(
        (resp :any) =>{
          if(resp){
            console.log(resp.data);
          }
        }
      );
    }
}
