const bcrypt = require('bcryptjs');

const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');
const SportsFacility = require('../models/SportsFacility');

const seedDatabase = async () => {
  try {
    console.log('Starting Sportingo database seeding...');

    // ==========================================
    // 1. SEED CATEGORIES
    // ==========================================

    const categories = [
      {
        name: 'Cricket Equipment',
        slug: 'cricket',
        description: 'Cricket bats, balls, gloves and protective gear',
      },
      {
        name: 'Football Equipment',
        slug: 'football',
        description: 'Football boots, balls and accessories',
      },
      {
        name: 'Basketball Equipment',
        slug: 'basketball',
        description: 'Basketball shoes, balls and accessories',
      },
      {
        name: 'Badminton Equipment',
        slug: 'badminton',
        description: 'Badminton rackets, shuttlecocks and accessories',
      },
      {
        name: 'Running Gear',
        slug: 'running',
        description: 'Running shoes, clothing and accessories',
      },
      {
        name: 'Fitness Equipment',
        slug: 'fitness',
        description: 'Fitness, workout and training equipment',
      },
      {
        name: 'Tennis Equipment',
        slug: 'tennis',
        description: 'Tennis rackets, balls and accessories',
      },
      {
        name: 'Swimming Equipment',
        slug: 'swimming',
        description: 'Swimming goggles, caps and accessories',
      },
      {
        name: 'Sports Accessories',
        slug: 'accessories',
        description: 'Sports bags, bottles, protection and accessories',
      },
    ];

    for (const category of categories) {
      await Category.updateOne(
        { slug: category.slug },
        { $setOnInsert: category },
        { upsert: true }
      );
    }

    console.log('Categories seeded successfully.');

    // ==========================================
    // 2. SEED DEMO USERS IF DATABASE IS EMPTY
    // ==========================================

    let demoOwner = await User.findOne({
      email: 'owner@sportingo.com',
    });

    const userCount = await User.countDocuments();

    if (userCount === 0) {
      const hashedPassword = await bcrypt.hash('123456', 10);

      const admin = await User.create({
        name: 'Sportingo Admin',
        email: 'admin@sportingo.com',
        password: hashedPassword,
        role: 'ADMIN',
      });

      demoOwner = await User.create({
        name: 'Sportingo Facility Owner',
        email: 'owner@sportingo.com',
        password: hashedPassword,
        role: 'FACILITY_OWNER',
      });

      await User.create({
        name: 'Sportingo Customer',
        email: 'user@sportingo.com',
        password: hashedPassword,
        role: 'CUSTOMER',
      });

      console.log('Demo users created successfully.');
    } else {
      console.log('Existing users detected. Skipping demo user creation.');
    }

    // ==========================================
    // 3. SEED PRODUCTS
    // ==========================================

    const products = [
      // CRICKET
      {
        name: 'SG Kashmir Willow Cricket Bat',
        description: 'Durable Kashmir willow cricket bat suitable for practice and club matches.',
        brand: 'SG',
        category: 'Cricket Equipment',
        sportType: 'Cricket',
        skillLevel: 'Intermediate',
        productType: 'Cricket Bat',
        price: 2499,
        originalPrice: 3299,
        discount: 24,
        stock: 25,
        rating: 4.5,
        reviewCount: 32,
        images: ['https://images.unsplash.com/photo-1531415074968-036ba1b575da'],
        specifications: {
          Material: 'Kashmir Willow',
          Size: 'Full Size',
          Weight: '1180 g',
        },
        isTrending: true,
      },
      {
        name: 'MRF Genius Cricket Bat',
        description: 'Premium cricket bat designed for powerful shots and professional training.',
        brand: 'MRF',
        category: 'Cricket Equipment',
        sportType: 'Cricket',
        skillLevel: 'Professional',
        productType: 'Cricket Bat',
        price: 5999,
        originalPrice: 7499,
        discount: 20,
        stock: 15,
        rating: 4.8,
        reviewCount: 45,
        images: ['https://images.unsplash.com/photo-1531415074968-036ba1b575da'],
        specifications: {
          Material: 'English Willow',
          Size: 'Full Size',
          Weight: '1200 g',
        },
        isTrending: true,
      },
      {
        name: 'SG Test Cricket Ball',
        description: 'High-quality red leather cricket ball for competitive cricket.',
        brand: 'SG',
        category: 'Cricket Equipment',
        sportType: 'Cricket',
        skillLevel: 'Professional',
        productType: 'Cricket Ball',
        price: 699,
        originalPrice: 899,
        discount: 22,
        stock: 40,
        rating: 4.6,
        reviewCount: 28,
        images: ['https://images.unsplash.com/photo-1531415074968-036ba1b575da'],
        specifications: {
          Material: 'Leather',
          Color: 'Red',
          Type: 'Match Ball',
        },
        isTrending: false,
      },
      {
        name: 'Cricket Batting Gloves',
        description: 'Comfortable batting gloves with extra protection and grip.',
        brand: 'SS',
        category: 'Cricket Equipment',
        sportType: 'Cricket',
        skillLevel: 'Intermediate',
        productType: 'Batting Gloves',
        price: 899,
        originalPrice: 1199,
        discount: 25,
        stock: 35,
        rating: 4.4,
        reviewCount: 21,
        images: ['https://images.unsplash.com/photo-1531415074968-036ba1b575da'],
        specifications: {
          Material: 'Synthetic Leather',
          Protection: 'High Density Foam',
          Size: 'Adult',
        },
        isTrending: false,
      },

      // FOOTBALL
      {
        name: 'Adidas Al Rihla FIFA Match Ball',
        description: 'Match-quality football with excellent flight stability and control.',
        brand: 'Adidas',
        category: 'Football Equipment',
        sportType: 'Football',
        skillLevel: 'Intermediate',
        productType: 'Match Ball',
        price: 2499,
        originalPrice: 3299,
        discount: 24,
        stock: 30,
        rating: 4.8,
        reviewCount: 36,
        images: ['https://images.unsplash.com/photo-1614632537423-1e6c2e7e0b5f'],
        specifications: {
          Material: 'TPU',
          Size: '5',
          Type: 'Match Ball',
        },
        isTrending: true,
      },
      {
        name: 'Nike Mercurial Football Boots',
        description: 'Lightweight football boots designed for speed and quick movement.',
        brand: 'Nike',
        category: 'Football Equipment',
        sportType: 'Football',
        skillLevel: 'Professional',
        productType: 'Football Boots',
        price: 4999,
        originalPrice: 6499,
        discount: 23,
        stock: 20,
        rating: 4.7,
        reviewCount: 40,
        images: ['https://images.unsplash.com/photo-1511886929837-354d827aae26'],
        specifications: {
          Material: 'Synthetic Upper',
          Sole: 'Firm Ground',
          Type: 'Football Boots',
        },
        isTrending: true,
      },
      {
        name: 'Puma Football Training Jersey',
        description: 'Breathable sports jersey for football training and matches.',
        brand: 'Puma',
        category: 'Football Equipment',
        sportType: 'Football',
        skillLevel: 'Beginner',
        productType: 'Sports Jersey',
        price: 999,
        originalPrice: 1499,
        discount: 33,
        stock: 45,
        rating: 4.3,
        reviewCount: 18,
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'],
        specifications: {
          Material: 'Polyester',
          Fit: 'Regular',
          Type: 'Training Jersey',
        },
        isTrending: false,
      },
      {
        name: 'Football Shin Guards',
        description: 'Lightweight shin guards offering reliable protection during matches.',
        brand: 'Nike',
        category: 'Football Equipment',
        sportType: 'Football',
        skillLevel: 'Intermediate',
        productType: 'Protective Gear',
        price: 599,
        originalPrice: 799,
        discount: 25,
        stock: 50,
        rating: 4.4,
        reviewCount: 22,
        images: ['https://images.unsplash.com/photo-1511886929837-354d827aae26'],
        specifications: {
          Material: 'Hard Shell',
          Protection: 'Shin',
          Size: 'Adult',
        },
        isTrending: false,
      },

      // BADMINTON
      {
        name: 'Yonex Astrox Badminton Racket',
        description: 'Power-oriented badminton racket suitable for advanced players.',
        brand: 'Yonex',
        category: 'Badminton Equipment',
        sportType: 'Badminton',
        skillLevel: 'Professional',
        productType: 'Badminton Racket',
        price: 4999,
        originalPrice: 6499,
        discount: 23,
        stock: 18,
        rating: 4.9,
        reviewCount: 51,
        images: ['https://images.unsplash.com/photo-1626224583764-f87db24ac4ea'],
        specifications: {
          Material: 'Graphite',
          Weight: '4U',
          Grip: 'G4',
        },
        isTrending: true,
      },
      {
        name: 'Li-Ning Badminton Racket',
        description: 'Lightweight racket with balanced performance for recreational players.',
        brand: 'Li-Ning',
        category: 'Badminton Equipment',
        sportType: 'Badminton',
        skillLevel: 'Intermediate',
        productType: 'Badminton Racket',
        price: 1999,
        originalPrice: 2799,
        discount: 29,
        stock: 25,
        rating: 4.5,
        reviewCount: 29,
        images: ['https://images.unsplash.com/photo-1626224583764-f87db24ac4ea'],
        specifications: {
          Material: 'Carbon Fiber',
          Weight: '4U',
          Grip: 'G4',
        },
        isTrending: false,
      },
      {
        name: 'Yonex Nylon Shuttlecock Pack',
        description: 'Durable nylon shuttlecocks suitable for training and casual games.',
        brand: 'Yonex',
        category: 'Badminton Equipment',
        sportType: 'Badminton',
        skillLevel: 'Beginner',
        productType: 'Shuttlecock',
        price: 499,
        originalPrice: 699,
        discount: 29,
        stock: 60,
        rating: 4.4,
        reviewCount: 20,
        images: ['https://images.unsplash.com/photo-1626224583764-f87db24ac4ea'],
        specifications: {
          Material: 'Nylon',
          Quantity: '6 Pieces',
          Type: 'Training',
        },
        isTrending: false,
      },

      // BASKETBALL
      {
        name: 'Spalding NBA Basketball',
        description: 'Durable basketball designed for indoor and outdoor practice.',
        brand: 'Spalding',
        category: 'Basketball Equipment',
        sportType: 'Basketball',
        skillLevel: 'Intermediate',
        productType: 'Basketball',
        price: 1999,
        originalPrice: 2699,
        discount: 26,
        stock: 30,
        rating: 4.7,
        reviewCount: 34,
        images: ['https://images.unsplash.com/photo-1519861531473-9200262188bf'],
        specifications: {
          Material: 'Rubber Composite',
          Size: '7',
          Type: 'Outdoor Basketball',
        },
        isTrending: true,
      },
      {
        name: 'Nike Basketball Shoes',
        description: 'Supportive basketball shoes with cushioning and traction.',
        brand: 'Nike',
        category: 'Basketball Equipment',
        sportType: 'Basketball',
        skillLevel: 'Professional',
        productType: 'Basketball Shoes',
        price: 5999,
        originalPrice: 7999,
        discount: 25,
        stock: 20,
        rating: 4.8,
        reviewCount: 42,
        images: ['https://images.unsplash.com/photo-1519861531473-9200262188bf'],
        specifications: {
          Material: 'Mesh and Synthetic',
          Sole: 'Rubber',
          Type: 'Basketball Shoes',
        },
        isTrending: true,
      },

      // TENNIS
      {
        name: 'Wilson Pro Tennis Racket',
        description: 'Balanced tennis racket designed for control and power.',
        brand: 'Wilson',
        category: 'Tennis Equipment',
        sportType: 'Tennis',
        skillLevel: 'Intermediate',
        productType: 'Tennis Racket',
        price: 3999,
        originalPrice: 5299,
        discount: 25,
        stock: 20,
        rating: 4.7,
        reviewCount: 31,
        images: ['https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0'],
        specifications: {
          Material: 'Graphite',
          HeadSize: '100 sq in',
          Grip: 'L3',
        },
        isTrending: true,
      },
      {
        name: 'Wilson Tennis Ball Pack',
        description: 'High-performance tennis balls suitable for practice and matches.',
        brand: 'Wilson',
        category: 'Tennis Equipment',
        sportType: 'Tennis',
        skillLevel: 'Beginner',
        productType: 'Tennis Balls',
        price: 699,
        originalPrice: 899,
        discount: 22,
        stock: 45,
        rating: 4.5,
        reviewCount: 24,
        images: ['https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0'],
        specifications: {
          Quantity: '3 Balls',
          Type: 'All Court',
          Color: 'Yellow',
        },
        isTrending: false,
      },

      // RUNNING
      {
        name: 'Nike Vaporfly Pro Running Shoes',
        description: 'High-performance running shoes engineered for speed, comfort and endurance.',
        brand: 'Nike',
        category: 'Running Gear',
        sportType: 'Running',
        skillLevel: 'Professional',
        productType: 'Footwear',
        price: 8499,
        originalPrice: 10999,
        discount: 22,
        stock: 25,
        rating: 4.9,
        reviewCount: 48,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff'],
        specifications: {
          Midsole: 'ZoomX Foam',
          Upper: 'VaporWeave Mesh',
          Type: 'Running Shoes',
        },
        isTrending: true,
      },
      {
        name: 'Adidas Ultraboost Running Shoes',
        description: 'Comfortable running shoes with responsive cushioning for everyday training.',
        brand: 'Adidas',
        category: 'Running Gear',
        sportType: 'Running',
        skillLevel: 'Intermediate',
        productType: 'Footwear',
        price: 6999,
        originalPrice: 8999,
        discount: 22,
        stock: 30,
        rating: 4.8,
        reviewCount: 39,
        images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff'],
        specifications: {
          Midsole: 'Boost Cushioning',
          Upper: 'Primeknit',
          Type: 'Running Shoes',
        },
        isTrending: true,
      },
      {
        name: 'Running Sports T-Shirt',
        description: 'Lightweight moisture-wicking t-shirt for running and workouts.',
        brand: 'Puma',
        category: 'Running Gear',
        sportType: 'Running',
        skillLevel: 'Beginner',
        productType: 'Sports Clothing',
        price: 799,
        originalPrice: 1199,
        discount: 33,
        stock: 50,
        rating: 4.4,
        reviewCount: 23,
        images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab'],
        specifications: {
          Material: 'Polyester',
          Fit: 'Regular',
          Type: 'Running T-Shirt',
        },
        isTrending: false,
      },

      // FITNESS
      {
        name: 'Adjustable Dumbbell Set',
        description: 'Adjustable dumbbells for strength training at home or in the gym.',
        brand: 'Sportingo',
        category: 'Fitness Equipment',
        sportType: 'Fitness',
        skillLevel: 'Intermediate',
        productType: 'Dumbbells',
        price: 2999,
        originalPrice: 3999,
        discount: 25,
        stock: 20,
        rating: 4.6,
        reviewCount: 27,
        images: ['https://images.unsplash.com/photo-1583454110551-21f2fa2afe61'],
        specifications: {
          Material: 'Cast Iron',
          Weight: 'Adjustable',
          Type: 'Strength Training',
        },
        isTrending: true,
      },
      {
        name: 'Yoga Exercise Mat',
        description: 'Comfortable non-slip yoga mat for stretching, yoga and floor exercises.',
        brand: 'Sportingo',
        category: 'Fitness Equipment',
        sportType: 'Fitness',
        skillLevel: 'Beginner',
        productType: 'Yoga Mat',
        price: 899,
        originalPrice: 1299,
        discount: 31,
        stock: 40,
        rating: 4.5,
        reviewCount: 26,
        images: ['https://images.unsplash.com/photo-1592432678016-e910b452f9a2'],
        specifications: {
          Material: 'TPE',
          Thickness: '6 mm',
          Type: 'Exercise Mat',
        },
        isTrending: false,
      },
      {
        name: 'Resistance Band Training Set',
        description: 'Resistance bands for strength training, stretching and rehabilitation workouts.',
        brand: 'Sportingo',
        category: 'Fitness Equipment',
        sportType: 'Fitness',
        skillLevel: 'Beginner',
        productType: 'Resistance Bands',
        price: 699,
        originalPrice: 999,
        discount: 30,
        stock: 45,
        rating: 4.4,
        reviewCount: 19,
        images: ['https://images.unsplash.com/photo-1599058917212-d750089bc07e'],
        specifications: {
          Material: 'Latex',
          Quantity: '5 Bands',
          Type: 'Training Set',
        },
        isTrending: false,
      },
      {
        name: 'Skipping Rope Speed Trainer',
        description: 'Lightweight skipping rope for cardio and endurance training.',
        brand: 'Sportingo',
        category: 'Fitness Equipment',
        sportType: 'Fitness',
        skillLevel: 'Beginner',
        productType: 'Skipping Rope',
        price: 299,
        originalPrice: 499,
        discount: 40,
        stock: 60,
        rating: 4.3,
        reviewCount: 17,
        images: ['https://images.unsplash.com/photo-1599058917212-d750089bc07e'],
        specifications: {
          Material: 'PVC and Foam',
          Type: 'Speed Rope',
          Usage: 'Cardio',
        },
        isTrending: false,
      },

      // SWIMMING
      {
        name: 'Speedo Swimming Goggles',
        description: 'Comfortable swimming goggles with clear vision and adjustable straps.',
        brand: 'Speedo',
        category: 'Swimming Equipment',
        sportType: 'Swimming',
        skillLevel: 'Intermediate',
        productType: 'Swimming Goggles',
        price: 1299,
        originalPrice: 1699,
        discount: 24,
        stock: 30,
        rating: 4.7,
        reviewCount: 33,
        images: ['https://images.unsplash.com/photo-1530549387789-4c1017266635'],
        specifications: {
          Lens: 'Anti Fog',
          Strap: 'Adjustable',
          Type: 'Swimming Goggles',
        },
        isTrending: true,
      },
      {
        name: 'Swimming Silicone Cap',
        description: 'Stretchable silicone swimming cap designed to provide a comfortable fit.',
        brand: 'Speedo',
        category: 'Swimming Equipment',
        sportType: 'Swimming',
        skillLevel: 'Beginner',
        productType: 'Swimming Cap',
        price: 499,
        originalPrice: 699,
        discount: 29,
        stock: 45,
        rating: 4.4,
        reviewCount: 20,
        images: ['https://images.unsplash.com/photo-1530549387789-4c1017266635'],
        specifications: {
          Material: 'Silicone',
          Size: 'Adult',
          Type: 'Swimming Cap',
        },
        isTrending: false,
      },

      // SPORTS ACCESSORIES
      {
        name: 'Sportingo Sports Backpack',
        description: 'Spacious sports backpack for carrying shoes, clothing and equipment.',
        brand: 'Sportingo',
        category: 'Sports Accessories',
        sportType: 'Multi-Sport',
        skillLevel: 'Beginner',
        productType: 'Sports Bag',
        price: 1499,
        originalPrice: 1999,
        discount: 25,
        stock: 35,
        rating: 4.5,
        reviewCount: 28,
        images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62'],
        specifications: {
          Material: 'Polyester',
          Capacity: '30 Liters',
          Type: 'Sports Backpack',
        },
        isTrending: true,
      },
      {
        name: 'Insulated Sports Water Bottle',
        description: 'Reusable sports water bottle for hydration during training and outdoor activities.',
        brand: 'Sportingo',
        category: 'Sports Accessories',
        sportType: 'Multi-Sport',
        skillLevel: 'Beginner',
        productType: 'Water Bottle',
        price: 599,
        originalPrice: 899,
        discount: 33,
        stock: 50,
        rating: 4.4,
        reviewCount: 25,
        images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8'],
        specifications: {
          Material: 'Stainless Steel',
          Capacity: '750 ml',
          Type: 'Sports Bottle',
        },
        isTrending: false,
      },
      {
        name: 'Sports Ankle Support',
        description: 'Flexible ankle support designed to provide stability during sports and workouts.',
        brand: 'Sportingo',
        category: 'Sports Accessories',
        sportType: 'Multi-Sport',
        skillLevel: 'Intermediate',
        productType: 'Support Gear',
        price: 399,
        originalPrice: 599,
        discount: 33,
        stock: 40,
        rating: 4.3,
        reviewCount: 16,
        images: ['https://images.unsplash.com/photo-1579758629938-03607ccdbaba'],
        specifications: {
          Material: 'Elastic Fabric',
          Size: 'Adjustable',
          Type: 'Ankle Support',
        },
        isTrending: false,
      },
      {
        name: 'Sports Training Cones Set',
        description: 'Training cones for agility drills, speed training and sports practice.',
        brand: 'Sportingo',
        category: 'Sports Accessories',
        sportType: 'Multi-Sport',
        skillLevel: 'Beginner',
        productType: 'Training Equipment',
        price: 499,
        originalPrice: 799,
        discount: 38,
        stock: 40,
        rating: 4.5,
        reviewCount: 21,
        images: ['https://images.unsplash.com/photo-1574629810360-7efbbe195018'],
        specifications: {
          Material: 'Flexible Plastic',
          Quantity: '10 Cones',
          Type: 'Training Set',
        },
        isTrending: false,
      },
    ];

    let insertedProducts = 0;

    for (const product of products) {
      const result = await Product.updateOne(
        { name: product.name },
        { $setOnInsert: product },
        { upsert: true }
      );

      if (result.upsertedCount > 0) {
        insertedProducts++;
      }
    }

    console.log(`${insertedProducts} new products added.`);
    console.log(`${await Product.countDocuments()} total products in database.`);

    // ==========================================
    // 4. SEED FACILITIES ONLY FOR A FRESH DATABASE
    // ==========================================

    if (userCount === 0 && demoOwner) {
      const facilities = [
        {
          name: 'Sportingo Arena & FIFA Turf',
          description: 'Premium football turf for friendly matches, training and tournaments.',
          sportTypes: ['Football'],
          location: {
            address: 'Indiranagar',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560038',
          },
          pricePerHour: 1500,
          images: ['https://images.unsplash.com/photo-1522778119026-d647f0596c20'],
          amenities: ['Floodlights', 'Changing Rooms', 'Parking'],
          rating: 4.7,
          reviewCount: 35,
          owner: demoOwner._id,
          isApproved: true,
        },
        {
          name: 'Koramangala BWF Indoor Badminton Club',
          description: 'Indoor badminton courts for recreational players and competitive training.',
          sportTypes: ['Badminton'],
          location: {
            address: 'Koramangala',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560034',
          },
          pricePerHour: 600,
          images: ['https://images.unsplash.com/photo-1626224583764-f87db24ac4ea'],
          amenities: ['Indoor Courts', 'Changing Rooms', 'Equipment Rental'],
          rating: 4.6,
          reviewCount: 28,
          owner: demoOwner._id,
          isApproved: true,
        },
        {
          name: 'Bangalore Hoops & Astro Arena HSR',
          description: 'Basketball court and sports arena for training and team games.',
          sportTypes: ['Basketball'],
          location: {
            address: 'HSR Layout',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560102',
          },
          pricePerHour: 1000,
          images: ['https://images.unsplash.com/photo-1519861531473-9200262188bf'],
          amenities: ['Lighting', 'Seating', 'Parking'],
          rating: 4.5,
          reviewCount: 24,
          owner: demoOwner._id,
          isApproved: true,
        },
        {
          name: 'Jayanagar Clay Tennis Club',
          description: 'Tennis courts for practice sessions, coaching and recreational matches.',
          sportTypes: ['Tennis'],
          location: {
            address: 'Jayanagar',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560041',
          },
          pricePerHour: 800,
          images: ['https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0'],
          amenities: ['Coaching', 'Equipment Rental', 'Seating'],
          rating: 4.4,
          reviewCount: 19,
          owner: demoOwner._id,
          isApproved: true,
        },
        {
          name: 'Whitefield Box Cricket Nets & Turf',
          description: 'Box cricket turf and practice nets for friends and teams.',
          sportTypes: ['Cricket'],
          location: {
            address: 'Whitefield',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560066',
          },
          pricePerHour: 1200,
          images: ['https://images.unsplash.com/photo-1531415074968-036ba1b575da'],
          amenities: ['Floodlights', 'Practice Nets', 'Parking'],
          rating: 4.6,
          reviewCount: 31,
          owner: demoOwner._id,
          isApproved: true,
        },
        {
          name: 'JP Nagar Olympic Swimming & Fitness Pool',
          description: 'Swimming pool and fitness facility for training and recreational swimming.',
          sportTypes: ['Swimming', 'Fitness'],
          location: {
            address: 'JP Nagar',
            city: 'Bangalore',
            state: 'Karnataka',
            pincode: '560078',
          },
          pricePerHour: 500,
          images: ['https://images.unsplash.com/photo-1530549387789-4c1017266635'],
          amenities: ['Changing Rooms', 'Showers', 'Coaching'],
          rating: 4.5,
          reviewCount: 26,
          owner: demoOwner._id,
          isApproved: true,
        },
      ];

      for (const facility of facilities) {
        await SportsFacility.updateOne(
          { name: facility.name },
          { $setOnInsert: facility },
          { upsert: true }
        );
      }

      console.log('Demo facilities seeded successfully.');
    } else {
      console.log('Existing database detected. Skipping demo facility creation.');
    }

    console.log('Sportingo database seeding completed successfully.');
  } catch (error) {
    console.error('Sportingo seeding failed:', error);
    throw error;
  }
};

module.exports = seedDatabase;