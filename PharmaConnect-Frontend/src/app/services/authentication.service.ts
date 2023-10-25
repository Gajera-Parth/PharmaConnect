import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(private http: HttpClient) { }

  login(credentials: any, role: string): Observable<any> {
    if (role === "ROLE_ADMIN") {
      return this.http.post<any>(`http://localhost:8080/api/auth/v1/signin/store`, credentials);
    }
    return this.http.post<any>(`http://localhost:8080/api/auth/v1/signin/users`, credentials);
  }

  signup(userInfo: any): Observable<any> {
    if (userInfo.role === "ROLE_ADMIN") {
      return this.http.post<any>(`http://localhost:8080/api/auth/v1/signup/store`, userInfo);
    }
    return this.http.post<any>(`http://localhost:8080/api/auth/v1/signup/users`, userInfo);
  }
}
