import mongoose from 'mongoose'

const connectDB = async() => {
  try {
      const connectInstance = await mongoose.connect(process.env.MONGODB_URL)
      console.log(`MONGODB Is CONNECTED SUCCESSFULLY ${connectInstance}`)
  } catch (error) {
console.log('MONGODB Is Not Connected' , error)
process.exit(1)

  }
}
export default connectDB