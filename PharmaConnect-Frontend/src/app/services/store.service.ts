import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StoreService {

  constructor(private http:HttpClient) {}

  getAllDrugs(): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/store/drug/getAllDrugs`);
  }

  getDrugsForStore(storeId: string | null): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/store/availableDrugsFor/${storeId}`);
  }

  getStorePurchases(storeId: string | null): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/reservation/store/reserved-bookings/${storeId}`);
  }

  addDrug(data: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/store/drug/addNewStoreDrugPrice`, data);
  }

  updateDrug(data: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/store/drug/updateStoreDrugPrice`, data);
  }

  deleteDrug(drugId: number, storeId: number): Observable<any> {
    return this.http.delete<any>(`http://localhost:8080/store/drug/deleteDrug/${drugId}/${storeId}`);
  }

  getProfile(storeId: string | null, data: any, token: string | null): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/store/profile/${storeId}`, data, {
      headers: {
        "Authorization": "Bearer " + token
      }
    });
  }

  updateProfile(requestBody: any, token: string | null) {
    return this.http.post<any>(`http://localhost:8080/store/update/profile`, requestBody, {
      headers: {
        "Authorization": "Bearer " + token
      }
    })
  }

  completePurchase(reservationId: number): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/reservation/store/drug-purchase`, {"reservationId": reservationId});
  }

  getStoreReviews(storeId: string | null): Observable<any>{
    return this.http.get<any>(`http://localhost:8080/reviews/getStoreReviews/${storeId}`)
  }

  addStoreReviews(data: any): Observable<any>{
    return this.http.post<any>(`http://localhost:8080/reviews/addStoreReviews`, data)
  }
}
