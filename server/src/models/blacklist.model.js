import mongoose from "mongoose";



/**
 * @swagger
 * components:
 *   schemas:
 *    BlacklistToken:
 *     type: object
 *    required:
 *     - token
 *   properties:
 *    token:
 *    type: string
 *   description: The JWT token that is blacklisted and should not be accepted for authentication.
 *   example:
 *   token: "
 * eyJhbGciOi
 * JIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NDg3YjEwYjA4ZDUyMDAxODQ0YjE4ZSIsImlhdCI6MTY5ODk0MDg3OSwiZXhwIjoxNjk4OTQ0NDc5fQ.
 * bXQ6Zs8n9eVqjH7v1c2l5k3z4a5b6c7d8e9f0g1h2i3j4k5l6m7n8o9p0q1r2s3t4u5v6w7x8y9z0A"
 */
const blacklistTokenSchema = new mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required"],
    },
  },
  { timestamps: true },
);

export const Blacklist = mongoose.model("Blacklist", blacklistTokenSchema);


