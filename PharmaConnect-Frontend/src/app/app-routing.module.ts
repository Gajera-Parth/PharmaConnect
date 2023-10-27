import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { AgentComponent } from './agent/agent.component';
import { DashboardComponent } from './agent/dashboard/dashboard.component';
import { ProductsComponent } from './agent/products/products.component';
import { UserComponent } from './user/user.component';
import { PreviousOrdersComponent } from './user/previous-orders/previous-orders.component';
import { UserDashboardComponent } from './user/user-dashboard/user-dashboard.component';
import { AboutMedicineComponent } from './user/about-medicine/about-medicine.component';
import { OrdersComponent } from './agent/dashboard/orders/orders.component';
import { ProfileComponent } from './agent/profile/profile.component';
const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch:'full'},
  {path: 'login', component: LoginComponent},
  {path: 'signup', component: SignupComponent},
  {path: 'store', component: AgentComponent, data:{requiresLogin: true}, children: [
    {path: 'profile', component: ProfileComponent},
    {path: 'dashboard', component: DashboardComponent},
    {path: 'products', component: ProductsComponent},
    {path: 'orders', component: OrdersComponent}
  ]},
  {path: 'user', component: UserComponent, data:{requiresLogin: true}, children: [
    {path: 'user-dashboard', component: UserDashboardComponent},
    {path: 'previousorders', component: PreviousOrdersComponent},
    {path: 'aboutmedicine', component: AboutMedicineComponent}
  ]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
