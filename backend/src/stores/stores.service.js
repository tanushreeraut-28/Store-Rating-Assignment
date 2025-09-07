export class StoresService {
  constructor(storeRepo, usersService) {
    this.storeRepo = storeRepo;
    this.usersService = usersService;
  }

  async create(storeDto, ownerId) {
    // Assuming ownerId is passed in storeDto
    const owner = await this.usersService.findOneById(storeDto.ownerId || ownerId);
    const store = this.storeRepo.create({ ...storeDto, owner: owner });
    return this.storeRepo.save(store);
  }

  async findAll() {
    return this.storeRepo.find({ relations: ["owner"] });
  }

  async findOneById(id) {
    return this.storeRepo.findOne({ where: { store_id: id }, relations: ["owner"] });
  }

  async update(id, updateDto) {
    await this.storeRepo.update({ store_id: id }, updateDto);
    return this.findOneById(id);
  }

  async remove(id) {
    return this.storeRepo.delete({ store_id: id });
  }

  async updateRating(storeId, average, count) {
    await this.storeRepo.update(
      { store_id: storeId },
      { average_rating: average, ratings_count: count }
    );
    return this.findOneById(storeId);
  }
}
