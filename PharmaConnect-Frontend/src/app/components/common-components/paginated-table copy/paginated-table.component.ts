import {AfterViewInit, Component, Input, SimpleChanges, ViewChild} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';

/**
 * @title Table with pagination
 */
@Component({
  selector: 'paginated-table-orders',
  styleUrls: ['paginated-table.component.sass'],
  templateUrl: 'paginated-table.component.html'
})
export class PaginatedTableOrdersComponent implements AfterViewInit {
  @Input() displayedColumns: string[] = ['purchase_id', 'drug_name', 'purchase_date', 'price', 'quantity', 'totalBill'];
  @Input() columnNames: string[] = ['Order ID', 'Drug Name', 'Date of Purchase', 'Price', 'Quantity', 'Total Bill'];
  @Input() data: any[] = [];
  dataSource: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  ngOnChanges(changes: SimpleChanges): void {
      this.dataSource = new MatTableDataSource<any>(this.data);
  }
}
export interface PeriodicElement {
  orderID: number;
  orderedBy: string;
  dateOfOrder: string;
  totalBill: number;
}

const ELEMENT_DATA = [
  {orderID: 1, orderedBy: 'ABC', quantity: 1, dateOfOrder: '10th October 2023', totalBill: 200.5},
  {orderID: 2, orderedBy: 'PQR', quantity: 4, dateOfOrder: '05th October 2023', totalBill: 34.55},
  {orderID: 3, orderedBy: 'XYZ', quantity: 6, dateOfOrder: '03rd October 2023',totalBill: 67.9},
  {orderID: 4, orderedBy: 'ERY', quantity: 9, dateOfOrder: '24th September 2023',totalBill: 14.2},
  {orderID: 5, orderedBy: 'UIH', quantity: 10, dateOfOrder: '15th September 2023',totalBill: 24.0},
  {orderID: 6, orderedBy: 'IOP', quantity: 12, dateOfOrder: '12th September 2023',totalBill: 56.0}
];
