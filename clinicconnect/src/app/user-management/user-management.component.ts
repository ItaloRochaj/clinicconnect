import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.css']
})
export class UserManagementComponent {
  // Sample user data
  users = [
    {
      name: 'Dr. Emily Carter',
      email: 'emily.carter@example.com',
      role: 'Doctor',
      status: 'Active'
    },
    {
      name: 'Nurse David Lee',
      email: 'david.lee@example.com',
      role: 'Nurse',
      status: 'Active'
    },
    {
      name: 'Admin Sarah Jones',
      email: 'sarah.jones@example.com',
      role: 'Administrator',
      status: 'Active'
    },
    {
      name: 'Receptionist Michael Brown',
      email: 'michael.brown@example.com',
      role: 'Receptionist',
      status: 'Inactive'
    },
    {
      name: 'Patient Support Alex Green',
      email: 'alex.green@example.com',
      role: 'Support',
      status: 'Active'
    }
  ];

  // Function to handle adding a new user
  addUser() {
    console.log('Add user clicked');
    // This would typically open a modal or navigate to a form
  }

  // Function to handle editing a user
  editUser(user: any) {
    console.log('Edit user clicked', user);
    // This would typically open a modal or navigate to a form
  }
}
