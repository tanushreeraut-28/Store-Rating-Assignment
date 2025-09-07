import { AuthService } from './auth.service.js';

export class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  async signup(body) {
    return this.authService.signup(body);
  }

  async login(body) {
    return this.authService.login(body);
  }
}
