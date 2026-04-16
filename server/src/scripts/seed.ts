import { env } from "../config/env.js";
import { initializeDatabase, sequelize } from "../infrastructure/database/sequelize.js";
import { CarAttribute } from "../modules/attributes/models/attribute.model.js";
import { CarModel } from "../modules/car-models/models/car-model.model.js";
import { Car } from "../modules/cars/models/car.model.js";
import { Picture } from "../modules/pictures/models/picture.model.js";
import { User } from "../modules/users/models/user.model.js";

type SeedAttribute = {
  description: string;
  doorCount: number;
  fuelConsumption: string;
  fuelType: string;
  horsepower: number;
  isAutomatic: boolean;
  modelYear: number;
  name: string;
  sahibindenLink: string;
  tramerLink: string;
};

type SeedCar = {
  attribute: SeedAttribute;
  carModelName: string;
  imageUrls: string[];
  isFeatured: boolean;
  price: string;
  title: string;
};

const seedCars: SeedCar[] = [
  {
    attribute: {
      description:
        "Executive long-wheelbase sedan prepared as a showroom-ready flagship listing for the initial catalog.",
      doorCount: 4,
      fuelConsumption: "7.40",
      fuelType: "Diesel",
      horsepower: 286,
      isAutomatic: true,
      modelYear: 2024,
      name: "S 400 d 4MATIC Long AMG",
      sahibindenLink: "https://example.com/listings/mercedes-s400d-long-amg",
      tramerLink: "https://example.com/reports/mercedes-s400d-long-amg",
    },
    carModelName: "Mercedes-Benz S-Class",
    imageUrls: [
      "https://placehold.co/1600x900/png?text=Mercedes-Benz+S-Class+Front",
      "https://placehold.co/1600x900/png?text=Mercedes-Benz+S-Class+Interior",
    ],
    isFeatured: true,
    price: "12950000.00",
    title: "2024 Mercedes-Benz S 400 d 4MATIC Long AMG",
  },
  {
    attribute: {
      description:
        "Performance coupe sample listing seeded for the first public catalog and admin dashboard workflows.",
      doorCount: 2,
      fuelConsumption: "11.10",
      fuelType: "Gasoline",
      horsepower: 650,
      isAutomatic: true,
      modelYear: 2024,
      name: "911 Turbo S",
      sahibindenLink: "https://example.com/listings/porsche-911-turbo-s",
      tramerLink: "https://example.com/reports/porsche-911-turbo-s",
    },
    carModelName: "Porsche 911",
    imageUrls: [
      "https://placehold.co/1600x900/png?text=Porsche+911+Turbo+S+Front",
      "https://placehold.co/1600x900/png?text=Porsche+911+Turbo+S+Cabin",
    ],
    isFeatured: true,
    price: "18400000.00",
    title: "2024 Porsche 911 Turbo S",
  },
  {
    attribute: {
      description:
        "Luxury SUV example prepared as a featured inventory item with full attribute and gallery data.",
      doorCount: 5,
      fuelConsumption: "8.90",
      fuelType: "Hybrid",
      horsepower: 530,
      isAutomatic: true,
      modelYear: 2024,
      name: "Range Rover Autobiography P530",
      sahibindenLink: "https://example.com/listings/range-rover-autobiography-p530",
      tramerLink: "https://example.com/reports/range-rover-autobiography-p530",
    },
    carModelName: "Range Rover",
    imageUrls: [
      "https://placehold.co/1600x900/png?text=Range+Rover+Autobiography+Front",
      "https://placehold.co/1600x900/png?text=Range+Rover+Autobiography+Rear",
    ],
    isFeatured: true,
    price: "16250000.00",
    title: "2024 Range Rover Autobiography P530",
  },
];

const ensureAdminUser = async () => {
  const email = env.defaultAdminEmail.trim().toLowerCase();
  const password = env.defaultAdminPassword;

  const existingUser = await User.findOne({ where: { email } });

  if (!existingUser) {
    const createdUser = await User.create({
      email,
      password,
      role: "admin",
    });

    console.log(`Default admin created: ${email}`);
    return createdUser;
  }

  existingUser.password = password;
  existingUser.role = "admin";
  await existingUser.save();

  console.log(`Default admin updated: ${email}`);
  return existingUser;
};

const ensureCarModel = async (name: string) => {
  const [carModel] = await CarModel.findOrCreate({
    defaults: { name },
    where: { name },
  });

  return carModel;
};

const seedInventory = async (adminUserId: number) => {
  for (const seedCar of seedCars) {
    const carModel = await ensureCarModel(seedCar.carModelName);

    const [car] = await Car.findOrCreate({
      defaults: {
        carModelId: carModel.id,
        isFeatured: seedCar.isFeatured,
        price: seedCar.price,
        title: seedCar.title,
        userId: adminUserId,
      },
      where: { title: seedCar.title },
    });

    await car.update({
      carModelId: carModel.id,
      isFeatured: seedCar.isFeatured,
      price: seedCar.price,
      title: seedCar.title,
      userId: adminUserId,
    });

    await sequelize.transaction(async (transaction) => {
      await CarAttribute.destroy({
        transaction,
        where: { carId: car.id },
      });

      await Picture.destroy({
        transaction,
        where: { carId: car.id },
      });

      await CarAttribute.create(
        {
          ...seedCar.attribute,
          carId: car.id,
        },
        { transaction },
      );

      await Picture.bulkCreate(
        seedCar.imageUrls.map((url) => ({
          carId: car.id,
          url,
        })),
        { transaction },
      );
    });

    console.log(`Seeded car: ${seedCar.title}`);
  }
};

const runSeed = async () => {
  await initializeDatabase();

  const adminUser = await ensureAdminUser();
  await seedInventory(adminUser.id);
};

runSeed()
  .then(async () => {
    await sequelize.close();
  })
  .catch(async (error: unknown) => {
    console.error("Failed to seed initial data", error);
    await sequelize.close();
    process.exitCode = 1;
  });