import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

class UnauthorizedException extends Error {
  constructor(message) {
    super(message);
    this.name = 'UnauthorizedException';
    this.status = 401;
  }
}

export class AuthService {
  constructor(usersService) {
    this.usersService = usersService;
  }

  async signup({ name, email, password, address }) {
    this.validate(name, email, password, address);

    const existingUser = await this.usersService.findByEmail(email);
    if (existingUser) throw new UnauthorizedException('User exists');

    const password_hash = await bcrypt.hash(password, 10);
    const user = await this.usersService.create({
      name,
      email,
      password_hash,
      address,
      role: 'normal_user',
    });

    const payload = { sub: user.user_id, email: user.email, role: user.role };
    const access_token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    return { access_token, user };
  }

  async login({ email, password }) {
    const user = await this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const payload = { sub: user.user_id, email: user.email, role: user.role };
    const access_token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    return { access_token, user };
  }

  validate(name, email, password, address) {
    if (!name || name.trim().length < 3 || name.trim().length > 60) {
      throw new UnauthorizedException('Name must be 3-60 characters');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      throw new UnauthorizedException('Invalid email');
    }

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;
    if (!password || !passwordRegex.test(password)) {
      throw new UnauthorizedException(
        'Password must be 8-16 chars with uppercase & special char'
      );
    }

    if (address && address.length > 400) {
      throw new UnauthorizedException('Address too long');
    }
  }
}
