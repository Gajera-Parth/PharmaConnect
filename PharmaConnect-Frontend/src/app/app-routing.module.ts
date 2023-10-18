import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { AgentComponent } from './agent/agent.component';
import { DashboardComponent } from './agent/dashboard/dashboard.component';
import { ProductsComponent } from './agent/products/products.component';

const routes: Routes = [
  {path: '', redirectTo: 'login', pathMatch:'full'},
  {path: 'login', component: LoginComponent},
  {path: 'signup', component: SignupComponent},
  {path: 'agent', component: AgentComponent, children: [
    {path: 'dashboard', component: DashboardComponent},
    {path: 'products', component: ProductsComponent}
  ]},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
