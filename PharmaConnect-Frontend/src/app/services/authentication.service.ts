import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor(private http: HttpClient) { }

  login(credentials: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/api/v1/signin`, credentials);
  }

  signup(userInfo: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/api/v1/signup`, userInfo);
  }
}
