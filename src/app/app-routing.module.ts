import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomersComponent } from '../customers/customers.component';
import { EditCustomerComponent } from '../customers/edit-customer/edit-customer.component';
import { AllCustomersComponent } from '../customers/all-customers/all-customers.component';
import { DeleteCustomerComponent } from '../customers/delete-customer/delete-customer.component';

const routes: Routes = [
  { path: '', redirectTo: '/customers', pathMatch: 'full' },
  { path: 'customers', component: CustomersComponent },
  { path: 'all-customers', component: AllCustomersComponent },
  { path: 'edit-customer', component: EditCustomerComponent },
  { path: 'delete-customer', component: DeleteCustomerComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
