import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App implements OnInit {

  // Login/Register
  isLogin = true;
  isLoggedIn = false;
  generatedCaptcha = '';
  enteredCaptcha = '';

  login = { email: '', password: '' };
  register = { name: '', email: '', password: '', confirmPassword: '' };

  // Restaurant Menu
  menu = [
    { id: 1, name: 'Burger', price: 120 },
    { id: 2, name: 'Pizza', price: 250 },
    { id: 3, name: 'Pasta', price: 180 },
    { id: 4, name: 'Fried Rice', price: 150 },
    { id: 5, name: 'Sandwich', price: 90 },
    { id: 6, name: 'Hot dog', price: 80 },
    { id: 7, name: 'Egg puff', price: 40 },
    { id: 8, name: 'Veg Corn Pizza', price: 180 },
  ];

  // Cart
  cart: any[] = [];

  ngOnInit() {
    this.generateCaptcha();
  }

  generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    this.generatedCaptcha = result;
    this.enteredCaptcha = '';
  }

  toggle() {
    this.isLogin = !this.isLogin;
    this.generateCaptcha();
  }

  loginSubmit() {
    if (this.enteredCaptcha.toUpperCase() !== this.generatedCaptcha) {
      alert('CAPTCHA is incorrect!');
      this.generateCaptcha();
      return;
    }

    const storedUser = localStorage.getItem(this.login.email.trim());
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      if (userData.password === this.login.password) {
        alert('Login Successful! Welcome to the Restaurant.');
        this.isLoggedIn = true;
      } else {
        alert('Incorrect Password!');
        this.generateCaptcha();
      }
    } else {
      alert('User not found. Please register first.');
      this.generateCaptcha();
    }
  }

  registerSubmit() {
    if (this.register.password !== this.register.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    localStorage.setItem(this.register.email.trim(), JSON.stringify(this.register));
    alert('Registration successful! Please login.');
    this.isLogin = true;
  }

  addToCart(item: any) {
    const existingItem = this.cart.find(i => i.id === item.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.cart.push({ ...item, quantity: 1 });
    }
  }

  removeFromCart(item: any) {
    const index = this.cart.findIndex(i => i.id === item.id);

    if (this.cart[index].quantity > 1) {
      this.cart[index].quantity -= 1;
    } else {
      this.cart.splice(index, 1);
    }
  }

  getTotal() {
    return this.cart.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  }

  logout() {
    this.isLoggedIn = false;
    this.login = { email: '', password: '' };
    this.cart = [];
    this.generateCaptcha();
  }
}
