import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StoreService {

  constructor(private http:HttpClient) {}

  getAllDrugs(): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/drug/getAllDrugs`);
  }

  getAllPurchases(): Observable<any> {
    return this.http.get<any>(`http://localhost:8080/purchases/getAllPurchases`);
  }

  addDrug(data: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/drug/addNewStoreDrugPrice`, data);
  }

  updateDrug(data: any): Observable<any> {
    return this.http.post<any>(`http://localhost:8080/drug/updateStoreDrugPrice`, data);
  }

  deleteDrug(drugId: number, storeId: number): Observable<any> {
    return this.http.delete<any>(`http://localhost:8080/drug/deleteDrug/${drugId}/${storeId}`);
  }
}
