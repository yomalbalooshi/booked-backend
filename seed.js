require('dotenv').config()
const mongoose = require('mongoose')

const City = require('./models/City')
const Company = require('./models/Company')
const Hotel = require('./models/Hotel')
const Room = require('./models/Room')
const Customer = require('./models/Customer')
const Booking = require('./models/Booking')
const Review = require('./models/Review')

const mockCities = require('./seeders/mockCities')
const mockCompanies = require('./seeders/mockCompanies')
const mockHotels = require('./seeders/mockHotels').mockHotels
const mockRooms = require('./seeders/mockRooms').mockRooms
const mockCustomers = require('./seeders/mockCustomer').mockCustomer
const mockBookings = require('./seeders/mockBooking').mockBooking
const mockReviews = require('./seeders/mockReviews')

function requireRecords(name, records) {
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error(`Expected ${name} seed data to be a non-empty array`)
  }

  return records
}

function buildSeedData() {
  const cities = requireRecords('cities', mockCities).map((city) => ({
    ...city,
    _id: new mongoose.Types.ObjectId()
  }))
  const companies = requireRecords('companies', mockCompanies).map((company) => ({
    ...company,
    _id: new mongoose.Types.ObjectId(),
    hotels: []
  }))
  const customers = requireRecords('customers', mockCustomers).map((customer) => ({
    ...customer,
    _id: new mongoose.Types.ObjectId(),
    bookings: []
  }))
  const hotels = requireRecords('hotels', mockHotels).map((hotel, index) => ({
    ...hotel,
    _id: new mongoose.Types.ObjectId(),
    companyId: companies[index % companies.length]._id,
    location: cities[index % cities.length]._id,
    rooms: [],
    reviews: [],
    bookings: []
  }))

  const hotelsById = new Map(hotels.map((hotel) => [String(hotel._id), hotel]))
  const rooms = requireRecords('rooms', mockRooms).map((room, index) => {
    const hotel = hotels[index % hotels.length]
    hotel.rooms.push(new mongoose.Types.ObjectId())
    return {
      ...room,
      _id: hotel.rooms[hotel.rooms.length - 1],
      hotelId: hotel._id
    }
  })

  const bookings = requireRecords('bookings', mockBookings).map((booking, index) => {
    const room = rooms[index % rooms.length]
    const hotel = hotelsById.get(String(room.hotelId))
    const customer = customers[index % customers.length]
    const id = new mongoose.Types.ObjectId()

    hotel.bookings.push(id)
    customer.bookings.push(id)

    return {
      ...booking,
      _id: id,
      hotelId: hotel._id,
      roomType: room._id,
      customerId: customer._id
    }
  })

  const reviews = requireRecords('reviews', mockReviews).map((review, index) => {
    const hotel = hotels[index % hotels.length]
    const id = new mongoose.Types.ObjectId()

    hotel.reviews.push(id)

    return {
      ...review,
      _id: id,
      customerId: customers[index % customers.length]._id
    }
  })

  hotels.forEach((hotel) => {
    companies.find((company) => company._id.equals(hotel.companyId)).hotels.push(hotel._id)
  })

  return { cities, companies, customers, hotels, rooms, bookings, reviews }
}

async function seedDatabase({ reset = false } = {}) {
  if (!process.env.MONGODB_URI) {
    throw new Error('Set MONGODB_URI in the environment or in a .env file')
  }

  await mongoose.connect(process.env.MONGODB_URI)

  try {
    if (reset) {
      await Promise.all([
        City.deleteMany({}),
        Company.deleteMany({}),
        Hotel.deleteMany({}),
        Room.deleteMany({}),
        Customer.deleteMany({}),
        Booking.deleteMany({}),
        Review.deleteMany({})
      ])
      console.log('Cleared existing seed collections.')
    }

    const data = buildSeedData()
    await City.insertMany(data.cities)
    await Company.insertMany(data.companies)
    await Customer.insertMany(data.customers)
    await Hotel.insertMany(data.hotels)
    await Room.insertMany(data.rooms)
    await Booking.insertMany(data.bookings)
    await Review.insertMany(data.reviews)

    console.log(
      'Seeded MongoDB:',
      Object.entries(data)
        .map(([name, records]) => `${name}=${records.length}`)
        .join(', ')
    )
  } finally {
    await mongoose.disconnect()
  }
}

if (require.main === module) {
  const args = process.argv.slice(2)
  const unknownArgs = args.filter((arg) => arg !== '--reset')

  if (unknownArgs.length > 0) {
    console.error(`Unknown argument(s): ${unknownArgs.join(', ')}`)
    process.exitCode = 1
  } else {
    seedDatabase({ reset: args.includes('--reset') }).catch((error) => {
      console.error('Database seeding failed:', error)
      process.exitCode = 1
    })
  }
}

module.exports = { buildSeedData, seedDatabase }
