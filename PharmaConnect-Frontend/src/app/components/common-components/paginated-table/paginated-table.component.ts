import {AfterViewInit, Component, Input, OnChanges, SimpleChanges, ViewChild} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Output, EventEmitter } from '@angular/core';

/**
 * @title Table with pagination
 */
@Component({
  selector: 'paginated-table',
  styleUrls: ['paginated-table.component.sass'],
  templateUrl: 'paginated-table.component.html'
})
export class PaginatedTableComponent implements AfterViewInit, OnChanges {
  @Input() displayedColumns: string[] = ['code', 'drug_name', 'company_name', 'quantity', 'expiration_date', 'unit_price', 'update', 'delete'];
  @Input() columnNames: string[] = ['Code', 'Medicine Name', 'Company Name', 'Quantity', 'Expiration Date', 'Price'];
  @Input() data: any[] = [];
  @Output() updateEvent = new EventEmitter<any>();
  @Output() deleteEvent = new EventEmitter<any>();
  dataSource: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  ngOnChanges(changes: SimpleChanges): void {
      this.dataSource = new MatTableDataSource<any>(this.data);
  }

  UpdateDialog(code:any){
    this.updateEvent.emit(code);
  }

  DeleteDialog(code:number){
    this.deleteEvent.emit(code);
  }
}

export interface PeriodicElement {
  code: number;
  medicineName: string;
  companyName: string;
  quantity: number;
  expirationDate: string;
  price: string;
}

const ELEMENT_DATA = [
  {code: 1, medicineName: 'Hydrogen', companyName: 'Hydrogen', quantity: 1, expirationDate: '15th October 2025', price: 'H'},
  {code: 2, medicineName: 'Helium', companyName: 'Hydrogen', quantity: 4, expirationDate: '15th October 2025', price: 'He'},
  {code: 3, medicineName: 'Lithium', companyName: 'Hydrogen', quantity: 6, expirationDate: '15th October 2025',price: 'Li'},
  {code: 4, medicineName: 'Beryllium', companyName: 'Hydrogen', quantity: 9, expirationDate: '15th October 2025',price: 'Be'},
  {code: 5, medicineName: 'Boron', companyName: 'Hydrogen', quantity: 10, expirationDate: '15th October 2025',price: 'B'},
  {code: 6, medicineName: 'Carbon', companyName: 'Hydrogen', quantity: 12, expirationDate: '15th October 2025',price: 'C'},
  {code: 7, medicineName: 'Nitrogen', companyName: 'Hydrogen', quantity: 14, expirationDate: '15th October 2025',price: 'N'},
  {code: 8, medicineName: 'Oxygen', companyName: 'Hydrogen', quantity: 15, expirationDate: '15th October 2025',price: 'O'},
  {code: 9, medicineName: 'Fluorine', companyName: 'Hydrogen', quantity: 18, expirationDate: '15th October 2025',price: 'F'},
  {code: 10, medicineName: 'Neon',companyName: 'Hydrogen',  quantity: 20, expirationDate: '15th October 2025',price: 'Ne'},
  {code: 11, medicineName: 'Sodium',companyName: 'Hydrogen',  quantity: 22, expirationDate: '15th October 2025',price: 'Na'},
  {code: 12, medicineName: 'Magnesium', companyName: 'Hydrogen', quantity: 24, expirationDate: '15th October 2025',price: 'Mg'},
  {code: 13, medicineName: 'Aluminum', companyName: 'Hydrogen', quantity: 26, expirationDate: '15th October 2025',price: 'Al'},
  {code: 14, medicineName: 'Silicon', companyName: 'Hydrogen', quantity: 28, expirationDate: '15th October 2025',price: 'Si'},
  {code: 15, medicineName: 'Phosphorus', companyName: 'Hydrogen', quantity: 30, expirationDate: '15th October 2025',price: 'P'},
  {code: 16, medicineName: 'Sulfur', companyName: 'Hydrogen', quantity: 32, expirationDate: '15th October 2025',price: 'S'},
  {code: 17, medicineName: 'Chlorine', companyName: 'Hydrogen', quantity: 35, expirationDate: '15th October 2025',price: 'Cl'},
  {code: 18, medicineName: 'Argon', companyName: 'Hydrogen', quantity: 39, expirationDate: '15th October 2025',price: 'Ar'},
  {code: 19, medicineName: 'Potassium', companyName: 'Hydrogen', quantity: 39, expirationDate: '15th October 2025',price: 'K'},
  {code: 20, medicineName: 'Calcium', companyName: 'Hydrogen', quantity: 40, expirationDate: '15th October 2025',price: 'Ca'},
];
