import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "username is required"],
      unique: [true, "username already exit"],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: [true, "email already exit"],
    },
    password:{
         type: String,
      required: [true, "password is required"],
    },
      refreshToken: {
      type: String,
    },
  },
  { timestamps: true },
);

userSchema.pre("save",async function(){
  if(!this.isModified("password")) return;
  if(!this.password) return;
  this.password=await bcrypt.hash(this.password,10)
});

userSchema.methods.comparePassword=async function (password) {
   if(!this.password) return false;
   return await bcrypt.compare(password,this.password);
};

userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      email: this.email,
      username: this.username,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
    }
  );
};
userSchema.methods.generateRefreshToken = function () {
  return jwt.sign(
    {
      _id: this._id,
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
      expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
    }
  );
};

export const User = mongoose.model("User", userSchema);
