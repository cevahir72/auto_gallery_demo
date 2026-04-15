import type { FindOptions, Transaction } from "sequelize";

import { CarAttribute } from "../../attributes/models/attribute.model.js";
import { CarModel } from "../../car-models/models/car-model.model.js";
import { cloudinary } from "../../../infrastructure/cloudinary/cloudinary.js";
import { sequelize } from "../../../infrastructure/database/sequelize.js";
import { Picture } from "../../pictures/models/picture.model.js";
import { HttpError } from "../../../shared/types/http-error.js";
import {
  parseBoolean,
  parseDecimal,
  parseInteger,
  parseJsonField,
  parseOptionalDecimal,
  parseOptionalInteger,
  parseOptionalString,
  parseRequiredString,
} from "../../../shared/utils/parse-input.js";
import { Car } from "../models/car.model.js";

type UploadedImage = {
  publicId: string;
  url: string;
};

type CarAttributeInput = {
  name: string;
  modelYear: number;
  isAutomatic: boolean;
  fuelType: string;
  tramerLink: string | null;
  horsepower: number | null;
  doorCount: number | null;
  fuelConsumption: string | null;
  sahibindenLink: string | null;
  description: string | null;
};

type CreateCarInput = {
  title: string;
  price: string;
  isFeatured: boolean;
  carModelId: number;
  attributes: CarAttributeInput[];
};

type UpdateCarInput = {
  title?: string;
  price?: string;
  isFeatured?: boolean;
  carModelId?: number;
  attributes?: CarAttributeInput[];
  replacePictures: boolean;
};

const CAR_INCLUDE: NonNullable<FindOptions["include"]> = [
  {
    model: CarModel,
    as: "carModel",
    attributes: ["id", "name"],
  },
  {
    model: CarAttribute,
    as: "attributes",
  },
  {
    model: Picture,
    as: "pictures",
  },
];

const FEATURED_CAR_INCLUDE: NonNullable<FindOptions["include"]> = [
  {
    model: CarModel,
    as: "carModel",
    attributes: ["id", "name"],
  },
  {
    model: CarAttribute,
    as: "attributes",
    attributes: ["id", "name", "modelYear", "fuelType", "isAutomatic", "horsepower"],
  },
  {
    model: Picture,
    as: "pictures",
    attributes: ["id", "url"],
    separate: true,
    limit: 1,
    order: [["createdAt", "ASC"]],
  },
];

const ATTRIBUTE_FIELD_NAMES = [
  "name",
  "modelYear",
  "model_year",
  "isAutomatic",
  "is_automatic",
  "fuelType",
  "fuel_type",
  "tramerLink",
  "tramer_link",
  "horsepower",
  "doorCount",
  "door_count",
  "fuelConsumption",
  "fuel_consumption",
  "sahibindenLink",
  "sahibinden_link",
  "description",
] as const;

const destroyCloudinaryAssets = async (publicIds: string[]) => {
  await Promise.allSettled(publicIds.map((publicId) => cloudinary.uploader.destroy(publicId)));
};

const extractPublicIdFromUrl = (url: string) => {
  const uploadMarker = "/upload/";
  const uploadIndex = url.indexOf(uploadMarker);

  if (uploadIndex === -1) {
    return null;
  }

  const pathSegments = url.slice(uploadIndex + uploadMarker.length).split("/");

  if (pathSegments[0]?.startsWith("v")) {
    pathSegments.shift();
  }

  const publicId = pathSegments.join("/").replace(/\.[^.]+$/, "");

  return publicId || null;
};

const uploadImagesToCloudinary = async (files: Express.Multer.File[]) => {
  const uploads = await Promise.all(
    files.map(async (file) => {
      const result = await cloudinary.uploader.upload(
        `data:${file.mimetype};base64,${file.buffer.toString("base64")}`,
        {
          folder: "auto-gallery/cars",
          resource_type: "image",
        },
      );

      return {
        publicId: result.public_id,
        url: result.secure_url,
      } satisfies UploadedImage;
    }),
  );

  return uploads;
};

const normalizeAttributeInput = (input: Record<string, unknown>): CarAttributeInput => ({
  name: parseRequiredString(input.name, "Attribute name"),
  modelYear: parseInteger(input.modelYear ?? input.model_year, "Attribute modelYear"),
  isAutomatic: parseBoolean(input.isAutomatic ?? input.is_automatic, false),
  fuelType: parseRequiredString(input.fuelType ?? input.fuel_type, "Attribute fuelType"),
  tramerLink: parseOptionalString(input.tramerLink ?? input.tramer_link),
  horsepower: parseOptionalInteger(input.horsepower),
  doorCount: parseOptionalInteger(input.doorCount ?? input.door_count),
  fuelConsumption: parseOptionalDecimal(input.fuelConsumption ?? input.fuel_consumption),
  sahibindenLink: parseOptionalString(input.sahibindenLink ?? input.sahibinden_link),
  description: parseOptionalString(input.description),
});

const normalizeAttributes = (body: Record<string, unknown>): CarAttributeInput[] | undefined => {
  if (body.attributes !== undefined) {
    const parsedAttributes = parseJsonField<unknown>(body.attributes);

    if (!Array.isArray(parsedAttributes)) {
      if (typeof parsedAttributes !== "object" || parsedAttributes === null) {
        throw new HttpError(400, "Attributes payload must be an object or array.");
      }

      return [normalizeAttributeInput(parsedAttributes as Record<string, unknown>)];
    }

    return parsedAttributes.map((attribute) => {
      if (typeof attribute !== "object" || attribute === null) {
        throw new HttpError(400, "Each attribute must be an object.");
      }

      return normalizeAttributeInput(attribute as Record<string, unknown>);
    });
  }

  const hasInlineAttributeFields = ATTRIBUTE_FIELD_NAMES.some((fieldName) => body[fieldName] !== undefined);

  if (!hasInlineAttributeFields) {
    return undefined;
  }

  return [normalizeAttributeInput(body)];
};

const mapAttributeCreatePayload = (carId: number, attributes: CarAttributeInput[]) =>
  attributes.map((attribute) => ({
    ...attribute,
    carId,
  }));

const mapPictureCreatePayload = (carId: number, images: UploadedImage[]) =>
  images.map((image) => ({
    carId,
    url: image.url,
  }));

const parseCreateCarInput = (body: Record<string, unknown>): CreateCarInput => ({
  title: parseRequiredString(body.title, "title"),
  price: parseDecimal(body.price, "price"),
  isFeatured: parseBoolean(body.isFeatured ?? body.is_featured, false),
  carModelId: parseInteger(body.carModelId ?? body.car_model_id, "carModelId"),
  attributes: normalizeAttributes(body) ?? [],
});

const parseUpdateCarInput = (body: Record<string, unknown>): UpdateCarInput => {
  const attributes = normalizeAttributes(body);

  return {
    title: body.title !== undefined ? parseRequiredString(body.title, "title") : undefined,
    price: body.price !== undefined ? parseDecimal(body.price, "price") : undefined,
    isFeatured:
      body.isFeatured !== undefined || body.is_featured !== undefined
        ? parseBoolean(body.isFeatured ?? body.is_featured)
        : undefined,
    carModelId:
      body.carModelId !== undefined || body.car_model_id !== undefined
        ? parseInteger(body.carModelId ?? body.car_model_id, "carModelId")
        : undefined,
    attributes,
    replacePictures: parseBoolean(body.replacePictures ?? body.replace_pictures, false),
  };
};

const ensureCarModelExists = async (carModelId: number, transaction: Transaction) => {
  const carModel = await CarModel.findByPk(carModelId, { transaction });

  if (!carModel) {
    throw new HttpError(404, "Car model not found.");
  }
};

export class CarService {
  async createCar(
    adminUserId: number,
    body: Record<string, unknown>,
    files: Express.Multer.File[],
  ) {
    const payload = parseCreateCarInput(body);
    const uploadedImages = await uploadImagesToCloudinary(files);

    try {
      return await sequelize.transaction(async (transaction) => {
        await ensureCarModelExists(payload.carModelId, transaction);

        const car = await Car.create(
          {
            title: payload.title,
            price: payload.price,
            isFeatured: payload.isFeatured,
            carModelId: payload.carModelId,
            userId: adminUserId,
          },
          { transaction },
        );

        if (payload.attributes.length > 0) {
          await CarAttribute.bulkCreate(mapAttributeCreatePayload(car.id, payload.attributes), {
            transaction,
          });
        }

        if (uploadedImages.length > 0) {
          await Picture.bulkCreate(mapPictureCreatePayload(car.id, uploadedImages), { transaction });
        }

        return this.getCarOrThrow(car.id, transaction);
      });
    } catch (error) {
      await destroyCloudinaryAssets(uploadedImages.map((image) => image.publicId));
      throw error;
    }
  }

  async listCars() {
    return Car.findAll({
      include: CAR_INCLUDE,
      order: [
        ["createdAt", "DESC"],
        [{ model: CarAttribute, as: "attributes" }, "createdAt", "ASC"],
        [{ model: Picture, as: "pictures" }, "createdAt", "ASC"],
      ],
    });
  }

  async listFeaturedCars() {
    return Car.findAll({
      attributes: ["id", "title", "price", "isFeatured", "createdAt"],
      where: {
        isFeatured: true,
      },
      include: FEATURED_CAR_INCLUDE,
      limit: 3,
      order: [["createdAt", "DESC"]],
    });
  }

  async getCarById(id: number) {
    return this.getCarOrThrow(id);
  }

  async updateCar(id: number, body: Record<string, unknown>, files: Express.Multer.File[]) {
    const payload = parseUpdateCarInput(body);
    const existingCar = await this.getCarOrThrow(id);
    const uploadedImages = await uploadImagesToCloudinary(files);
    const previousPicturePublicIds = payload.replacePictures
      ? (existingCar.pictures ?? [])
          .map((picture) => extractPublicIdFromUrl(picture.url))
          .filter((publicId): publicId is string => publicId !== null)
      : [];

    try {
      const updatedCar = await sequelize.transaction(async (transaction) => {
        if (payload.carModelId !== undefined) {
          await ensureCarModelExists(payload.carModelId, transaction);
        }

        const nextCarValues: Partial<Car> = {};

        if (payload.title !== undefined) {
          nextCarValues.title = payload.title;
        }

        if (payload.price !== undefined) {
          nextCarValues.price = payload.price;
        }

        if (payload.isFeatured !== undefined) {
          nextCarValues.isFeatured = payload.isFeatured;
        }

        if (payload.carModelId !== undefined) {
          nextCarValues.carModelId = payload.carModelId;
        }

        if (Object.keys(nextCarValues).length > 0) {
          await existingCar.update(nextCarValues, { transaction });
        }

        if (payload.attributes !== undefined) {
          await CarAttribute.destroy({
            where: { carId: existingCar.id },
            transaction,
          });

          if (payload.attributes.length > 0) {
            await CarAttribute.bulkCreate(
              mapAttributeCreatePayload(existingCar.id, payload.attributes),
              { transaction },
            );
          }
        }

        if (uploadedImages.length > 0) {
          if (payload.replacePictures) {
            await Picture.destroy({
              where: { carId: existingCar.id },
              transaction,
            });
          }

          await Picture.bulkCreate(mapPictureCreatePayload(existingCar.id, uploadedImages), {
            transaction,
          });
        }

        return this.getCarOrThrow(existingCar.id, transaction);
      });

      if (payload.replacePictures && previousPicturePublicIds.length > 0) {
        await destroyCloudinaryAssets(previousPicturePublicIds);
      }

      return updatedCar;
    } catch (error) {
      await destroyCloudinaryAssets(uploadedImages.map((image) => image.publicId));
      throw error;
    }
  }

  async deleteCar(id: number) {
    const existingCar = await this.getCarOrThrow(id);
    const picturePublicIds = (existingCar.pictures ?? [])
      .map((picture) => extractPublicIdFromUrl(picture.url))
      .filter((publicId): publicId is string => publicId !== null);

    await sequelize.transaction(async (transaction) => {
      await Car.destroy({ where: { id }, transaction });
    });

    if (picturePublicIds.length > 0) {
      await destroyCloudinaryAssets(picturePublicIds);
    }
  }

  private async getCarOrThrow(id: number, transaction?: Transaction) {
    const car = await Car.findByPk(id, {
      include: CAR_INCLUDE,
      order: [
        [{ model: CarAttribute, as: "attributes" }, "createdAt", "ASC"],
        [{ model: Picture, as: "pictures" }, "createdAt", "ASC"],
      ],
      transaction,
    });

    if (!car) {
      throw new HttpError(404, "Car not found.");
    }

    return car;
  }
}