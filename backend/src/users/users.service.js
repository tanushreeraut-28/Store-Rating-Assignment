export class UsersService {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async findByEmail(email) {
    return this.userRepo.findOne({ where: { email } });
  }

  async create(userDto) {
    const user = this.userRepo.create(userDto);
    return this.userRepo.save(user);
  }

  async findAll() {
    return this.userRepo.find();
  }

  async findOneById(id) {
    return this.userRepo.findOne({ where: { user_id: id } });
  }

  async update(id, updateDto) {
    await this.userRepo.update({ user_id: id }, updateDto);
    return this.findOneById(id);
  }

  async remove(id) {
    return this.userRepo.delete({ user_id: id });
  }
}
