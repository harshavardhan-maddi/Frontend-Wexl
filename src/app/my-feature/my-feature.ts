import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgIf, NgClass } from '@angular/common';

type UserRole = 'Admin' | 'Doctor' | 'Reception';

@Component({
  selector: 'app-my-feature',
  standalone: true,
  imports: [FormsModule, NgIf, NgClass],
  templateUrl: './my-feature.html',
  styleUrls: ['./my-feature.css'],
})
export class MyFeatureComponent {
  roles: UserRole[] = ['Admin', 'Doctor', 'Reception'];
  selectedRole: UserRole | null = null;

  username = '';
  password = '';
  errorMessage = '';
  loginMessage = '';
  currentYear: number = new Date().getFullYear();

  selectRole(role: UserRole) {
    this.selectedRole = role;
    this.username = '';
    this.password = '';
    this.errorMessage = '';
    this.loginMessage = '';
  }

  backToRoleSelection() {
    this.selectedRole = null;
    this.username = '';
    this.password = '';
    this.errorMessage = '';
    this.loginMessage = '';
  }

  login() {
    if (!this.selectedRole) return;

    const isValid = this.checkCredentials(
      this.selectedRole,
      this.username.trim(),
      this.password
    );

    if (isValid) {
      this.errorMessage = '';
      this.loginMessage = `${this.selectedRole} login successful 🎉`;
    } else {
      this.loginMessage = '';
      this.errorMessage = `Invalid username or password for ${this.selectedRole}`;
    }
  }

  private checkCredentials(role: UserRole, username: string, password: string): boolean {
    const creds: Record<UserRole, { username: string; password: string }> = {
      Admin:     { username: 'admin',     password: 'admin123' },
      Doctor:    { username: 'doctor',    password: 'doc123' },
      Reception: { username: 'reception', password: 'rec123' },
    };

    const expected = creds[role];
    return username === expected.username && password === expected.password;
  }
}
