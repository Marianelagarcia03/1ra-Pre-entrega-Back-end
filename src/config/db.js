import mongoose from "mongoose";

const connectMongoDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB conectado con exito");
  } catch (error) {
    console.error("Error al conectar MongoDB", error);
    process.exit(1);
  }
};

export default connectMongoDB;
