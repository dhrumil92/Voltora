const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Station = require('./models/Station');

dotenv.config();

const sampleStations = [
  {
    name: 'Voltora Hub - SG Highway',
    address: 'Near Pakwan Cross Road, SG Highway',
    city: 'Ahmedabad',
    latitude: 23.0387,
    longitude: 72.5117,
    chargerType: 'CCS2',
    powerKW: 60,
    pricePerUnit: 18,
    totalSlots: 4
  },
  {
    name: 'ChargePoint Sabarmati Riverfront',
    address: 'Riverfront West Road, Paldi',
    city: 'Ahmedabad',
    latitude: 23.0125,
    longitude: 72.5678,
    chargerType: 'Type 2',
    powerKW: 22,
    pricePerUnit: 14,
    totalSlots: 3
  },
  {
    name: 'GreenGrid Prahlad Nagar',
    address: '100 Feet Anand Nagar Road, Prahlad Nagar',
    city: 'Ahmedabad',
    latitude: 23.0121,
    longitude: 72.5108,
    chargerType: 'CHAdeMO',
    powerKW: 50,
    pricePerUnit: 17,
    totalSlots: 2
  },
  {
    name: 'DAU Campus Fast Charge',
    address: 'Near Indroda Circle, Sector 7',
    city: 'Gandhinagar',
    latitude: 23.1885,
    longitude: 72.6289,
    chargerType: 'CCS2',
    powerKW: 50,
    pricePerUnit: 16,
    totalSlots: 4
  },
  {
    name: 'Gift City EV Plaza',
    address: 'Central Business District, GIFT City',
    city: 'Gandhinagar',
    latitude: 23.1605,
    longitude: 72.6836,
    chargerType: 'Type 2',
    powerKW: 22,
    pricePerUnit: 13,
    totalSlots: 5
  },
  {
    name: 'Alkapuri Power Station',
    address: 'RC Dutt Road, Alkapuri',
    city: 'Vadodara',
    latitude: 22.3106,
    longitude: 73.1725,
    chargerType: 'CCS2',
    powerKW: 60,
    pricePerUnit: 18,
    totalSlots: 3
  },
  {
    name: 'Vesu Rapid Charge',
    address: 'VIP Road, Vesu',
    city: 'Surat',
    latitude: 21.1418,
    longitude: 72.7709,
    chargerType: 'CCS2',
    powerKW: 120,
    pricePerUnit: 20,
    totalSlots: 6
  },
  {
    name: 'Adajan Eco Charger',
    address: 'LP Savani Road, Adajan',
    city: 'Surat',
    latitude: 21.1959,
    longitude: 72.7933,
    chargerType: 'Type 2',
    powerKW: 11,
    pricePerUnit: 12,
    totalSlots: 2
  }
];

const seedStations = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding');

    await Station.deleteMany({});
    const inserted = await Station.insertMany(sampleStations);
    console.log(`Inserted ${inserted.length} sample stations`);

    await mongoose.connection.close();
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedStations();
