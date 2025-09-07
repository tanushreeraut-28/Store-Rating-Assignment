import { EntitySchema } from "typeorm";

export const Store = new EntitySchema({
  name: "Store",
  tableName: "stores",
  columns: {
    store_id: { type: Number, primary: true, generated: true },
    name: { type: String, length: 200 },
    description: { type: String, nullable: true, length: 1000 },
    average_rating: { type: "float", default: 0 },
    ratings_count: { type: Number, default: 0 },
    created_at: { type: "timestamp", createDate: true },
    updated_at: { type: "timestamp", updateDate: true },
  },
  relations: {
    owner: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "owner_id" },
      nullable: false,
    },
    ratings: {
      type: "one-to-many",
      target: "Rating",
      inverseSide: "store",
    },
  },
});
