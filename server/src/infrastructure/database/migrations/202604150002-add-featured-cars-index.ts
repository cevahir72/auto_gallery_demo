import type { QueryInterface } from "sequelize";

export const up = async ({ context }: { context: QueryInterface }) => {
  await context.addIndex("cars", ["is_featured", "created_at"], {
    name: "cars_is_featured_created_at_idx",
  });
};

export const down = async ({ context }: { context: QueryInterface }) => {
  await context.removeIndex("cars", "cars_is_featured_created_at_idx");
};