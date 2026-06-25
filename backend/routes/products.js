const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, admin } = require('../middleware/auth');

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = {};
    if (category && category !== 'All') query.category = category;
    if (search) query.name = { $regex: search, $options: 'i' };

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    if (sort === 'price_desc') sortOption = { price: -1 };

    const products = await Product.find(query).sort(sortOption);
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products - admin only
router.post('/', protect, admin, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/products/:id - admin only
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/products/:id - admin only
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/products/seed/data - seed electronics demo data
router.post('/seed/data', async (req, res) => {
  try {
    await Product.deleteMany({});
    const products = [
      {
        name: 'ESP32 DevKit V1',
        description: 'Dual-core 240MHz Xtensa LX6 processor with WiFi 802.11 b/g/n and Bluetooth 4.2. 4MB flash, 520KB SRAM. 30 GPIO pins, 12-bit ADC, DAC, I2C, SPI, UART, PWM. Ideal for IoT, automation, and wireless projects.',
        price: 349,
        originalPrice: 449,
        category: 'Microcontrollers',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 42,
        tags: ['WiFi', 'Bluetooth', 'IoT', 'Dual-core'],
        rating: 4.8,
        numReviews: 214
      },
      {
        name: 'ESP32-S3 WROOM-1',
        description: 'AI-capable ESP32-S3 with Xtensa LX7, USB OTG, 8MB PSRAM, 16MB flash. Built-in neural network acceleration for TensorFlow Lite. Supports WiFi and Bluetooth 5. Perfect for edge AI and computer vision.',
        price: 499,
        originalPrice: null,
        category: 'Microcontrollers',
        image: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400',
        stock: 18,
        tags: ['AI', 'USB-OTG', 'PSRAM', 'TFLite'],
        rating: 4.9,
        numReviews: 87
      },
      {
        name: 'Arduino Uno R3',
        description: 'Classic ATmega328P microcontroller board running at 16MHz. 14 digital I/O pins, 6 analog inputs, USB interface. Perfect for beginners, hobbyists, and rapid prototyping. Massive library and community support.',
        price: 599,
        originalPrice: 699,
        category: 'Microcontrollers',
        image: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=400',
        stock: 65,
        tags: ['Beginner', 'AVR', 'ATmega328P'],
        rating: 4.7,
        numReviews: 512
      },
      {
        name: 'Raspberry Pi Pico W',
        description: 'RP2040 dual-core ARM Cortex-M0+ at 133MHz with onboard CYW43439 WiFi chip. 264KB SRAM, 2MB flash. MicroPython and C/C++ support. 26 multi-function GPIO pins. Low cost, high performance.',
        price: 249,
        originalPrice: null,
        category: 'Microcontrollers',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 33,
        tags: ['WiFi', 'MicroPython', 'RP2040'],
        rating: 4.6,
        numReviews: 198
      },
      {
        name: 'DHT22 Temperature & Humidity Sensor',
        description: 'High-accuracy digital sensor with ±0.5°C temperature accuracy and ±2% RH humidity accuracy. Single-wire protocol, 3.3V-5V operation. Range: -40°C to 80°C, 0-100% RH. Ideal for weather stations and HVAC.',
        price: 89,
        originalPrice: 120,
        category: 'Sensors',
        image: 'https://images.unsplash.com/photo-1464925257126-6450e871c667?w=400',
        stock: 120,
        tags: ['Temperature', 'Humidity', 'Digital'],
        rating: 4.5,
        numReviews: 341
      },
      {
        name: 'HC-SR04 Ultrasonic Distance Sensor',
        description: 'Ultrasonic distance measurement sensor with 2cm–400cm range. 15° measuring angle, 40kHz ultrasound, ±3mm accuracy. 5V operation, trigger and echo pins. Great for obstacle avoidance and robotics.',
        price: 49,
        originalPrice: null,
        category: 'Sensors',
        image: 'https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?w=400',
        stock: 200,
        tags: ['Distance', 'Ultrasonic', 'Robotics'],
        rating: 4.4,
        numReviews: 289
      },
      {
        name: 'MPU-6050 Gyroscope + Accelerometer',
        description: '6-axis IMU combining 3-axis gyroscope and 3-axis accelerometer. I2C interface, built-in DMP for motion processing. ±250/500/1000/2000°/s gyro range, ±2/4/8/16g accel range. 3.3V/5V compatible.',
        price: 79,
        originalPrice: 99,
        category: 'Sensors',
        image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=400',
        stock: 77,
        tags: ['IMU', 'I2C', '6-axis', 'Gyroscope'],
        rating: 4.6,
        numReviews: 156
      },
      {
        name: 'BMP280 Barometric Pressure Sensor',
        description: 'High-precision barometric pressure and temperature sensor. I2C/SPI interface, 300–1100 hPa pressure range, ±1 hPa accuracy. Ultra-low power consumption. Perfect for altitude measurement and weather monitoring.',
        price: 65,
        originalPrice: null,
        category: 'Sensors',
        image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=400',
        stock: 90,
        tags: ['Pressure', 'Altitude', 'I2C', 'SPI'],
        rating: 4.7,
        numReviews: 103
      },
      {
        name: '16x2 LCD Display with I2C Backpack',
        description: 'Blue/white backlit LCD display with I2C adapter module. Only 2 data wires needed (SDA/SCL). 5V/3.3V compatible, adjustable contrast and backlight. Displays 2 lines × 16 characters. Library ready.',
        price: 129,
        originalPrice: 179,
        category: 'Displays',
        image: 'https://images.unsplash.com/photo-1608452964553-9b4d97b2752f?w=400',
        stock: 55,
        tags: ['LCD', 'I2C', '16x2', 'Backlit'],
        rating: 4.3,
        numReviews: 227
      },
      {
        name: '0.96" OLED Display SSD1306',
        description: '128×64 pixel OLED display with SSD1306 driver. I2C interface (only 2 pins), works at 3.3V/5V. High contrast, self-emitting (no backlight needed). Supports text, graphics, and custom fonts. Very low power.',
        price: 99,
        originalPrice: null,
        category: 'Displays',
        image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=400',
        stock: 88,
        tags: ['OLED', 'I2C', '128x64', 'SSD1306'],
        rating: 4.8,
        numReviews: 445
      },
      {
        name: 'Li-Po Battery 3.7V 1000mAh',
        description: 'Rechargeable lithium polymer battery with JST-PH 2.0mm connector. Built-in overcharge, overdischarge, and short-circuit protection circuit. Compact and lightweight. Ideal for portable ESP32/Arduino projects.',
        price: 149,
        originalPrice: 199,
        category: 'Power',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 40,
        tags: ['3.7V', 'JST', 'LiPo', 'Rechargeable'],
        rating: 4.5,
        numReviews: 88
      },
      {
        name: 'TP4056 USB-C Li-Ion Charger Module',
        description: 'USB-C Li-Ion/Li-Po battery charger with overcharge and discharge protection. Charges at 1A, indicator LEDs for charging/done status. Input: 5V USB-C. Output: 4.2V. Tiny PCB fits any project.',
        price: 29,
        originalPrice: null,
        category: 'Power',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 300,
        tags: ['USB-C', 'Charger', 'TP4056', 'Li-Ion'],
        rating: 4.6,
        numReviews: 512
      },
      {
        name: 'Jumper Wire Kit 120pcs',
        description: 'Assorted 120-piece jumper wire kit: 40x male-to-male, 40x male-to-female, 40x female-to-female. 20cm length, solid core with flexible silicone insulation. Breadboard compatible. Color coded.',
        price: 59,
        originalPrice: 89,
        category: 'Components',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 500,
        tags: ['Breadboard', 'Kit', 'Jumper'],
        rating: 4.4,
        numReviews: 876
      },
      {
        name: '830-Point Solderless Breadboard',
        description: 'Full-size 830 tie-point breadboard for prototyping. ABS plastic housing, two power rails each side, nickel-plated spring contacts. Self-adhesive backing. Compatible with DIP ICs, Arduino, ESP32.',
        price: 69,
        originalPrice: null,
        category: 'Components',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 150,
        tags: ['Prototyping', '830-point', 'Solderless'],
        rating: 4.7,
        numReviews: 654
      },
      {
        name: 'Resistor Kit 600pcs (30 values)',
        description: '600-piece resistor assortment in 30 E24 series values from 10Ω to 1MΩ. 1% tolerance, 1/4W rated, carbon film. Comes organized in a labeled storage box. Essential for every electronics workbench.',
        price: 99,
        originalPrice: 129,
        category: 'Components',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 200,
        tags: ['Resistor', 'Kit', 'E24', '1%'],
        rating: 4.9,
        numReviews: 432
      },
      {
        name: 'L298N Dual Motor Driver Module',
        description: 'Dual H-bridge motor driver based on L298N IC. Drive 2 DC motors (2A each) or 1 stepper motor. Input: 5–35V motor power, 5V logic. PWM speed control, direction control. Built-in 5V regulator.',
        price: 119,
        originalPrice: 149,
        category: 'Modules',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 60,
        tags: ['Motor', 'H-bridge', 'Stepper', 'L298N'],
        rating: 4.5,
        numReviews: 189
      },
      {
        name: 'TS100 Mini Soldering Iron',
        description: 'Portable smart soldering iron with OLED display and PID temperature control. 65W peak power, heats to 350°C in 10 seconds. USB-C powered, interchangeable tips, programmable presets. Perfect for SMD work.',
        price: 1899,
        originalPrice: 2299,
        category: 'Tools',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400',
        stock: 15,
        tags: ['Soldering', 'OLED', 'USB-C', 'SMD'],
        rating: 4.9,
        numReviews: 321
      }
    ];
    await Product.insertMany(products);
    res.json({ message: 'Electronics products seeded successfully', count: products.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
