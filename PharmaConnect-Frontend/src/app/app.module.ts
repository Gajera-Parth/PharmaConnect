import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SignupComponent } from './signup/signup.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { NgChartsModule } from 'ng2-charts';
import { AgentComponent } from './agent/agent.component';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatTableModule, MatTableDataSource } from  '@angular/material/table';
import { DashboardComponent } from './agent/dashboard/dashboard.component';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatMenuModule } from '@angular/material/menu';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatRadioModule } from '@angular/material/radio';
import { CardComponent } from './agent/dashboard/card/card.component';
import { AnnualSaleChartComponent } from './agent/dashboard/charts/annual-sale-chart/annual-sale-chart.component';
import { CustomerInformationComponent } from './agent/dashboard/charts/customer-information/customer-information.component';
import { BestSellingProductsComponent } from './agent/dashboard/charts/best-selling-products/best-selling-products.component';
import { ProductsComponent } from './agent/products/products.component';
import { NewMedComponent } from './agent/products/dialog/new-med/new-med.component';
import { DeleteMedComponent } from './agent/products/dialog/delete-med/delete-med.component';
import { UpdateMedComponent } from './agent/products/dialog/update-med/update-med.component';
import { MAT_DIALOG_DEFAULT_OPTIONS, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { UserComponent } from './user/user.component';
import { PreviousOrdersComponent } from './user/previous-orders/previous-orders.component';
import { UserDashboardComponent } from './user/user-dashboard/user-dashboard.component';
import { AboutMedicineComponent } from './user/about-medicine/about-medicine.component';
import { PaginatedTableComponent } from "./common-components/paginated-table/paginated-table.component";
import { OrdersComponent } from './agent/dashboard/orders/orders.component';
import { PaginatedTableOrdersComponent } from './common-components/paginated-table copy/paginated-table.component';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ProfileComponent } from './agent/profile/profile.component';
import { MedDialogComponent } from './user/dialog/med-dialog/med-dialog.component';
import { BloodDonationComponent } from './user/blood-donation/blood-donation.component';
import { BuyDialogComponent } from './user/dialog/buy-dialog/buy-dialog.component';
import { DonatebloodDialogComponent } from './user/dialog/donateblood-dialog/donateblood-dialog.component';

@NgModule({
    declarations: [
        AppComponent,
        LoginComponent,
        SignupComponent,
        AgentComponent,
        ProductsComponent,
        DashboardComponent,
        CardComponent,
        AnnualSaleChartComponent,
        CustomerInformationComponent,
        BestSellingProductsComponent,
        ProductsComponent,
        NewMedComponent,
        DeleteMedComponent,
        UpdateMedComponent,
        UserComponent,
        PreviousOrdersComponent,
        UserDashboardComponent,
        AboutMedicineComponent,
        PaginatedTableComponent,
        OrdersComponent,
        PaginatedTableOrdersComponent,
        ProfileComponent,
        MedDialogComponent,
        BloodDonationComponent,
        BuyDialogComponent,
        DonatebloodDialogComponent
    ],
    providers: [{ provide: MAT_DIALOG_DEFAULT_OPTIONS, useValue: { hasBackdrop: false } }
    ],
    bootstrap: [AppComponent],
    imports: [
        BrowserModule,
        AppRoutingModule,
        HttpClientModule,
        NgbModule,
        FormsModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        MatButtonToggleModule,
        NgChartsModule,
        MatToolbarModule,
        MatButtonModule,
        MatSidenavModule,
        MatIconModule,
        MatInputModule,
        MatSelectModule,
        MatListModule,
        MatGridListModule,
        MatCardModule,
        MatMenuModule,
        MatDialogModule,
        MatExpansionModule,
        MatTableModule,
        MatPaginatorModule,
        MatFormFieldModule,
        MatSortModule,
        MatRadioModule
    ]
})
export class AppModule { }
