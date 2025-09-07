import { StoresService } from './stores.service.js';

export class StoresController {
  constructor(storesService) {
    this.storesService = storesService;
  }

  async create(body) {
    return this.storesService.create(body);
  }

  async findAll() {
    return this.storesService.findAll();
  }

  async findOne(id) {
    return this.storesService.findOneById(id);
  }

  async update(id, body) {
    return this.storesService.update(id, body);
  }

  async remove(id) {
    return this.storesService.remove(id);
  }
}
