import { Schema, model } from "mongoose";
import { IUser } from "./user.interface";
import bcrypt from "bcrypt";
const userSchema = new Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    picture: {
        type: String,
        default: "https://www.gravatar.com/avatar/"
    }
}, {
    timestamps: true,
    versionKey: false
});


userSchema.pre("save", async function (next) {
  const user = this as IUser;
  user.password = await bcrypt.hash(user.password, 10);
  next();
});
const User = model<IUser>("User", userSchema);

export default User;
