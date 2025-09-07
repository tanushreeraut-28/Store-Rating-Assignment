export class UsersController {
  constructor(usersService) {
    this.usersService = usersService;
  }

  async getAllUsers() {
    return this.usersService.findAll();
  }

  async getUser(id) {
    return this.usersService.findOneById(id);
  }

  async createUser(body) {
    return this.usersService.create(body);
  }

  async updateUser(id, body) {
    return this.usersService.update(id, body);
  }

  async deleteUser(id) {
    return this.usersService.remove(id);
  }
}
