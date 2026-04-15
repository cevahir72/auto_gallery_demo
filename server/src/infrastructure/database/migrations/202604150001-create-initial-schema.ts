import { DataTypes, type QueryInterface } from "sequelize";

const timestampColumns = {
  created_at: {
    allowNull: false,
    type: DataTypes.DATE,
  },
  updated_at: {
    allowNull: false,
    type: DataTypes.DATE,
  },
};

export const up = async ({ context }: { context: QueryInterface }) => {
  await context.createTable("users", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("admin"),
      allowNull: false,
      defaultValue: "admin",
    },
    ...timestampColumns,
  });

  await context.createTable("car_models", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    ...timestampColumns,
  });

  await context.createTable("cars", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
    },
    is_featured: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
    car_model_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "car_models",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "RESTRICT",
    },
    ...timestampColumns,
  });

  await context.createTable("attributes", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    model_year: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    is_automatic: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    fuel_type: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    tramer_link: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    horsepower: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    door_count: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    fuel_consumption: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
    },
    sahibinden_link: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    car_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "cars",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    ...timestampColumns,
  });

  await context.createTable("pictures", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    car_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "cars",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    ...timestampColumns,
  });

  await context.createTable("customers", {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    ...timestampColumns,
  });

  await context.addIndex("cars", ["user_id"]);
  await context.addIndex("cars", ["car_model_id"]);
  await context.addIndex("attributes", ["car_id"]);
  await context.addIndex("pictures", ["car_id"]);
  await context.addIndex("customers", ["email"]);
};

export const down = async ({ context }: { context: QueryInterface }) => {
  await context.dropTable("customers");
  await context.dropTable("pictures");
  await context.dropTable("attributes");
  await context.dropTable("cars");
  await context.dropTable("car_models");
  await context.dropTable("users");

  await context.sequelize.query('DROP TYPE IF EXISTS "enum_users_role";');
};