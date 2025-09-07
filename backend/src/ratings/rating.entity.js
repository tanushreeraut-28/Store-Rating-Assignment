import { EntitySchema } from "typeorm";

export const Rating = new EntitySchema({
  name: "Rating",
  tableName: "ratings",
  columns: {
    rating_id: { type: Number, primary: true, generated: true },
    rating: { type: Number },
    created_at: { type: "timestamp", createDate: true },
    updated_at: { type: "timestamp", updateDate: true },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "user_id" },
      nullable: false,
    },
    store: {
      type: "many-to-one",
      target: "Store",
      joinColumn: { name: "store_id" },
      nullable: false,
    },
  },
  uniques: [
    {
      name: "unique_user_store",
      columns: ["user", "store"],
    },
  ],
});
