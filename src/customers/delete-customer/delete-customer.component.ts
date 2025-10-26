import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CustomerService } from '../../customer.service';

@Component({
  selector: 'app-delete-customer',
  templateUrl: './delete-customer.component.html',
  styleUrls: ['./delete-customer.component.css']
})
export class DeleteCustomerComponent {
  deleteForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private router: Router
  ) {
    this.deleteForm = this.fb.group({
      customerId: ['', [Validators.required, Validators.min(1)]]
    });
  }

  onSubmit(): void {
    if (this.deleteForm.valid) {
      const customerId = this.deleteForm.get('customerId')?.value;
      
      this.customerService.deleteCustomer(customerId).subscribe(
        () => {
          this.successMessage = 'Customer deleted successfully';
          this.deleteForm.reset();
          setTimeout(() => {
            this.router.navigate(['/customers']);
          }, 2000);
        },
        (error) => {
          this.errorMessage = 'Error deleting customer';
          console.error('Error deleting customer:', error);
        }
      );
    }
  }
} 