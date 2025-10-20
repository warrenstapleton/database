import { defineTask } from "#imports";
import { useDrizzle } from "#imports";

export default defineTask({
  meta: {
    name: "db:seed",
    description: "Seed the database",
  },
  async run() {
    console.log("Seeding database...");
    const users = [
      {
        name: "Warren Stapleton",
        email: "warren.stapleton@gmail.com",
        password: "password1",
      },
      {
        name: "Marina Arefyeva",
        email: "m.arefeva13@@gmail.com",
        password: "password2",
      },
    ];
    await useDrizzle().insert(tables.users).values(users);
    console.log("Database seeded successfully.");
    return { result: "Success" };
  },
});
