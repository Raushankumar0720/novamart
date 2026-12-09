import mongoose, { Model, Schema } from "mongoose";

export interface SavedAddressEntry {
  _id?: mongoose.Types.ObjectId;
  label: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface UserType {
  name: string;
  email: string;
  password?: string;
  image?: string;
  role: "USER" | "ADMIN";
  savedAddresses?: SavedAddressEntry[];
}

const savedAddressSchema = new Schema<SavedAddressEntry>(
  {
    label: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    postalCode: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true, default: "India" },
  },
  { _id: true }
);

const userSchema = new Schema<UserType>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      select: false,
    },

    image: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },

    savedAddresses: {
      type: [savedAddressSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const User: Model<UserType> =
  mongoose.models.User || mongoose.model<UserType>("User", userSchema);

export default User;
