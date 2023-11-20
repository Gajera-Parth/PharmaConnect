import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http:HttpClient) { }

  getMedicalStoresInCurrentLocation(requestBody: any): Observable<any> {
    return this.http.post<any>(`https://places.googleapis.com/v1/places:searchNearby`, requestBody, {
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": "AIzaSyDYQ8wDPj5AZ6LGQPHV3sg1Kj1EX3p0Y9g",
        "X-Goog-FieldMask": "*"
      }
    });
  }

  getAllDrugs(): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/store/drug/getAllDrugs`);
  }

  getStoresForMedicines(drugId: number): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/store/availableStoresFor/${drugId}`);
  }

  sendBloodDonationEmail(data: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/user/sendMail`, data);
  }

  getUserBookings(emailId: string | null): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/reservation/user/reserved-bookings/${emailId}`);
  }

  getUserProfile(requestBody: any, token: string | null): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/user/profile`, requestBody, {
      headers: {
        "Authorization": "Bearer " + token
      }
    });
  }

  updateUserProfile(requestBody: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/user/update/profile`, requestBody);
  }

  reserveMedicine(requestBody: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/reservation/user/drug-reserve`, requestBody);
  }

  getReservedBookings(userEmail: string | null): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/reservation/user/reserved-bookings/${userEmail}`);
  }

  updatePassword(requestBody: any, token: string | null): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/user/update/password`, requestBody, {
      headers: {
        "Authorization": "Bearer " + token
      }
    });
  }
}
