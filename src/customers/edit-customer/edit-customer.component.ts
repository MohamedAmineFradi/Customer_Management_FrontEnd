import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomerService } from '../../customer.service';
import { Customer } from '../../customer.model';

@Component({
  selector: 'app-edit-customer',
  templateUrl: './edit-customer.component.html',
  styleUrls: ['./edit-customer.component.css']
})
export class EditCustomerComponent implements OnInit {
  editForm: FormGroup;
  customerId: number = 0;
  errorMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.editForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.customerId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.customerId) {
      this.loadCustomer();
    }
  }

  loadCustomer(): void {
    this.customerService.getALL().subscribe(
      (customers) => {
        const customer = customers.find(c => c.id === this.customerId);
        if (customer) {
          this.editForm.patchValue(customer);
        } else {
          this.errorMessage = 'Customer not found';
        }
      },
      (error) => {
        this.errorMessage = 'Error loading customer data';
        console.error('Error loading customer:', error);
      }
    );
  }

  onSubmit(): void {
    if (this.editForm.valid) {
      const updatedCustomer: Customer = {
        id: this.customerId,
        ...this.editForm.value
      };

      this.customerService.updateCustomer(updatedCustomer).subscribe(
        () => {
          this.router.navigate(['/customers']);
        },
        (error) => {
          this.errorMessage = 'Error updating customer';
          console.error('Error updating customer:', error);
        }
      );
    }
  }
} 