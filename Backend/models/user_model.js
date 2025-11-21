import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters long"],
      select: false, // Don't include password in queries by default
    },
    profilePicture: {
      type: String, // URL to profile picture
      default: null,
    },
    location: {
      type: {
        type: String,
        default: "Point",
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        index: "2dsphere",
      },
      address: String,
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalRides: {
      type: Number,
      default: 0,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    preferences: {
      preferredVehicleType: {
        type: String,
        enum: ["bike", "car", "sedan", "suv", "luxury"],
        default: "car",
      },
      preferredPaymentMethod: {
        type: String,
        enum: ["cash", "card", "digital_wallet", "upi"],
        default: "card",
      },
      notifications: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: true },
        push: { type: Boolean, default: true },
      },
    },
    paymentMethods: [
      {
        type: {
          type: String,
          enum: ["card", "digital_wallet", "upi"],
          required: true,
        },
        provider: String,
        last4: String, // Last 4 digits for cards
        maskedNumber: String, // Masked payment number
        isDefault: { type: Boolean, default: false },
      },
    ],
    rideHistory: [
      {
        bookingId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Booking",
        },
        driverId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Driver",
        },
        rideDate: {
          type: Date,
          default: Date.now,
        },
        fare: Number,
        rating: {
          type: Number,
          min: 1,
          max: 5,
        },
        feedback: String,
      },
    ],
    emergencyContact: {
      name: String,
      phone: String,
    },
    deviceTokens: [String], // For push notifications
    lastActive: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
  }
);

// Indexes for better query performance
userSchema.index({ email: 1 });
userSchema.index({ phone: 1 });
userSchema.index({ "location.coordinates": "2dsphere" });

// Virtual for full name
userSchema.virtual("fullName").get(function () {
  return `${this.name}`;
});

// Method to exclude password when converting to JSON
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

// Pre-save middleware for password hashing (if needed)
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  // Hash password here if using bcrypt
  // this.password = await bcrypt.hash(this.password, 12);
  next();
});

const User = mongoose.model("User", userSchema);

export default User;
