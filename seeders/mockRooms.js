const mockRooms = [
    {
      roomType: "Standard Room",
      price: 120,
      amenities: ["Free Wi-Fi", "TV", "Air Conditioning"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Deluxe Room",
      price: 200,
      amenities: ["Free Wi-Fi", "Mini Bar", "Ocean View"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 2,
      images:  []
    },
    {
      roomType: "Suite",
      price: 300,
      amenities: ["Free Wi-Fi", "Jacuzzi", "Private Balcony"],
      hotelId:  "",
      "maxAdults": 4,
      "maxChildren": 2,
      images:  []
    },
    {
      roomType: "Family Room",
      price: 250,
      amenities: ["Free Wi-Fi", "Kid's Play Area", "Kitchenette"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 3,
      images:  []
    },
    {
      roomType: "Executive Suite",
      price: 400,
      amenities: ["Free Wi-Fi", "Conference Room Access", "City View"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Royal Suite",
      price: 350,
      amenities: ["Free Wi-Fi", "Jacuzzi", "Ocean View"],
      hotelId:  "",
      "maxAdults": 4,
      "maxChildren": 2,
      images:  []
    },
    {
      roomType: "Deluxe Room",
      price: 220,
      amenities: ["Free Wi-Fi", "Mini Bar", "City View"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Executive Suite",
      price: 300,
      amenities: ["Free Wi-Fi", "Conference Room Access", "Mountain View"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Standard Room",
      price: 150,
      amenities: ["Free Wi-Fi", "TV", "Garden View"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Premium Suite",
      price: 400,
      amenities: ["Free Wi-Fi", "Private Pool", "Skyline View"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 2,
      images:  []
    },
    {
      roomType: "Family Room",
      price: 250,
      amenities: ["Free Wi-Fi", "Kid's Play Area", "City View"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 3,
      images:  []
    },
    {
      roomType: "Cozy Cabin",
      price: 180,
      amenities: ["Free Wi-Fi", "Fireplace", "Forest View"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Nature Suite",
      price: 280,
      amenities: ["Free Wi-Fi", "Hiking Trail Access", "Lake View"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Elegant Retreat",
      price: 320,
      amenities: ["Free Wi-Fi", "Spa Services", "Garden View"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Luxury Suite",
      price: 380,
      amenities: ["Free Wi-Fi", "Butler Service", "City View"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Grand Suite",
      price: 450,
      amenities: ["Free Wi-Fi", "Penthouse Access", "Skyline View"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 2,
      images:  []
    },
    {
      roomType: "Presidential Suite",
      price: 550,
      amenities: ["Free Wi-Fi", "Private Butler", "Panoramic View"],
      hotelId:  "",
      "maxAdults": 4,
      "maxChildren": 2,
      images:  []
    },
    {
      roomType: "Premium Deluxe",
      price: 280,
      amenities: ["Free Wi-Fi", "Skyline View", "Jacuzzi"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Executive Suite",
      price: 350,
      amenities: ["Free Wi-Fi", "Cityscape View", "Private Lounge"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Divine Suite",
      price: 400,
      amenities: ["Free Wi-Fi", "Panoramic View", "Private Spa"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Luxury Retreat",
      price: 320,
      amenities: ["Free Wi-Fi", "Garden View", "In-room Fireplace"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Heavenly View",
      price: 250,
      amenities: ["Free Wi-Fi", "Mountain View", "Balcony"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Tranquil Retreat",
      price: 180,
      amenities: ["Free Wi-Fi", "Forest View", "Relaxation Lounge"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Skyline Retreat",
      price: 300,
      amenities: ["Free Wi-Fi", "City View", "Private Terrace"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Panoramic Suite",
      price: 380,
      amenities: ["Free Wi-Fi", "Floor-to-Ceiling Windows", "Sky Deck"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Golden Suite",
      price: 450,
      amenities: ["Free Wi-Fi", "Penthouse Access", "Skyline View"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 2,
      images:  []
    },
    {
      roomType: "Penthouse Suite",
      price: 550,
      amenities: ["Free Wi-Fi", "Private Butler", "Panoramic View"],
      hotelId:  "",
      "maxAdults": 4,
      "maxChildren": 2,
      images:  []
    },
    {
      roomType: "Deluxe Ocean View",
      price: 300,
      amenities: ["Free Wi-Fi", "Balcony", "Oceanfront"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Premium Beachfront Suite",
      price: 400,
      amenities: ["Free Wi-Fi", "Private Terrace", "Direct Beach Access"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Opulent Suite",
      price: 350,
      amenities: ["Free Wi-Fi", "Garden View", "Private Pool"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      images:  []
    },
    {
      roomType: "Luxury Beachfront Villa",
      price: 500,
      amenities: ["Free Wi-Fi", "Ocean View", "Private Beach Access"],
      hotelId:  "",
      "maxAdults": 4,
      "maxChildren": 2,
      "images": []
    },
    {
      roomType: "Beachside Retreat",
      price: 250,
      amenities: ["Free Wi-Fi", "Beach View", "Sunset Balcony"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Sunset Suite",
      price: 300,
      amenities: ["Free Wi-Fi", "Private Balcony", "Ocean Breeze"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Golden View",
      price: 280,
      amenities: ["Free Wi-Fi", "Cityscape View", "Golden Sunset"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Luxury Retreat",
      price: 350,
      amenities: ["Free Wi-Fi", "Penthouse Access", "Panoramic Sunset"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Golden Horizon Suite",
      price: 450,
      amenities: ["Free Wi-Fi", "Skyline View", "Private Terrace"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Elegant Retreat",
      price: 400,
      amenities: ["Free Wi-Fi", "Garden View", "Private Pool"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Golden Retreat",
      price: 380,
      amenities: ["Free Wi-Fi", "Cityscape View", "Luxury Lounge"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Luxury Lounge Suite",
      price: 420,
      amenities: ["Free Wi-Fi", "Panoramic View", "Exclusive Lounge Access"],
      hotelId:  "",
      "maxAdults": 3,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Harmony Haven Suite",
      price: 300,
      amenities: ["Free Wi-Fi", "Mountain View", "Tranquil Retreat"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      "images": []
    },
    {
      roomType: "Tranquil Escape",
      price: 250,
      amenities: ["Free Wi-Fi", "Forest View", "Peaceful Balcony"],
      hotelId:  "",
      "maxAdults": 2,
      "maxChildren": 1,
      "images": []
    }
]

module.exports = {
  mockRooms: mockRooms.map((room, index) => ({
    ...room,
    images: [`/images/rooms/room-${String((index % 30) + 1).padStart(2, '0')}.jpg`]
  }))
}
