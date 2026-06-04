/**
 * Sales & Revenue Analysis Dashboard
 * Mock Data Generator - Seeded & Deterministic
 */
const PRODUCTS = {
  "Technology": [
    { name: "MacBook Pro 16\"", price: 2499.00, cost: 1750.00 },
    { name: "iPhone 15 Pro", price: 999.00, cost: 650.00 },
    { name: "Dell XPS 15 Laptop", price: 1599.00, cost: 1150.00 },
    { name: "Sony WH-1000XM5 Headphones", price: 349.00, cost: 210.00 },
    { name: "Logitech MX Master 3S Mouse", price: 99.00, cost: 45.00 },
    { name: "Samsung 34\" Curved Monitor", price: 499.00, cost: 320.00 },
    { name: "iPad Air 11\"", price: 599.00, cost: 400.00 },
    { name: "Anker USB-C Multi-Port Hub", price: 59.00, cost: 22.00 }
  ],
  "Furniture": [
    { name: "Ergonomic Office Chair", price: 329.00, cost: 195.00 },
    { name: "Electric Standing Desk", price: 549.00, cost: 310.00 },
    { name: "Leather Executive Sofa", price: 899.00, cost: 520.00 },
    { name: "Minimalist Bookshelf", price: 179.00, cost: 95.00 },
    { name: "Modern Desk LED Lamp", price: 89.00, cost: 40.00 },
    { name: "3-Drawer Mobile File Cabinet", price: 149.00, cost: 80.00 },
    { name: "Conference Room Table", price: 1200.00, cost: 750.00 }
  ],
  "Office Supplies": [
    { name: "Heavy Duty Stapler Set", price: 35.00, cost: 14.00 },
    { name: "Premium Notebook 3-Pack", price: 25.00, cost: 8.50 },
    { name: "Gel Pens Assorted 24-Pack", price: 18.00, cost: 5.00 },
    { name: "Acrylic Desktop Organizer", price: 45.00, cost: 18.00 },
    { name: "Magnetic Glass Whiteboard", price: 119.00, cost: 55.00 },
    { name: "Ergonomic Memory Foam Mousepad", price: 22.00, cost: 7.50 },
    { name: "Cross-Cut Paper Shredder", price: 159.00, cost: 85.00 }
  ]
};
const REGIONS = {
  "West": [
    { state: "California", city: "San Francisco", lat: 37.7749, lng: -122.4194 },
    { state: "California", city: "Los Angeles", lat: 34.0522, lng: -118.2437 },
    { state: "Washington", city: "Seattle", lat: 47.6062, lng: -122.3321 },
    { state: "Colorado", city: "Denver", lat: 39.7392, lng: -104.9903 }
  ],
  "East": [
    { state: "New York", city: "New York City", lat: 40.7128, lng: -74.0060 },
    { state: "Massachusetts", city: "Boston", lat: 42.3601, lng: -71.0589 },
    { state: "Pennsylvania", city: "Philadelphia", lat: 39.9526, lng: -75.1652 }
  ],
  "South": [
    { state: "Texas", city: "Houston", lat: 29.7604, lng: -95.3698 },
    { state: "Texas", city: "Austin", lat: 30.2672, lng: -97.7431 },
    { state: "Florida", city: "Miami", lat: 25.7617, lng: -80.1918 },
    { state: "Georgia", city: "Atlanta", lat: 33.7490, lng: -84.3880 }
  ],
  "Central": [
    { state: "Illinois", city: "Chicago", lat: 41.8781, lng: -87.6298 },
    { state: "Ohio", city: "Columbus", lat: 39.9612, lng: -82.9988 },
    { state: "Michigan", city: "Detroit", lat: 42.3314, lng: -83.0458 }
  ]
};
const CUSTOMERS = [
  { name: "Acme Corporation", segment: "Corporate" },
  { name: "TechStart Inc.", segment: "Corporate" },
  { name: "Global Logistics Ltd", segment: "Corporate" },
  { name: "Apex Financial", segment: "Corporate" },
  { name: "Starlight Media", segment: "Corporate" },
  { name: "Alice Johnson", segment: "Consumer" },
  { name: "Bob Smith", segment: "Consumer" },
  { name: "Charlie Brown", segment: "Consumer" },
  { name: "David Miller", segment: "Consumer" },
  { name: "Emma Wilson", segment: "Consumer" },
  { name: "Frank Thomas", segment: "Consumer" },
  { name: "Grace Davis", segment: "Consumer" },
  { name: "Henry Martinez", segment: "Consumer" },
  { name: "Ivy Taylor", segment: "Consumer" },
  { name: "Jack Anderson", segment: "Consumer" },
  { name: "Creative Designs Studio", segment: "Home Office" },
  { name: "Oakwood Consulting", segment: "Home Office" },
  { name: "Riverbend Law Office", segment: "Home Office" },
  { name: "Pixel Perfect Agency", segment: "Home Office" },
  { name: "Vanguard Writers", segment: "Home Office" }
];
// Seeded random number generator
function SeededRandom(seed) {
  this.seed = seed;
  this.next = function() {
    // Simple LCG (Linear Congruential Generator)
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  };
  this.between = function(min, max) {
    return min + this.next() * (max - min);
  };
  this.choice = function(arr) {
    return arr[Math.floor(this.next() * arr.length)];
  };
}
function generateMockData(count = 600) {
  const rng = new SeededRandom(12345); // Seed for deterministic data
  const data = [];
  const customerHistory = {}; // Keep track of customers to set New vs Repeat
  // Setup start date 2024-01-01 and iterate forward to 2026-05-31
  const startDate = new Date(2024, 0, 1).getTime();
  const endDate = new Date(2026, 4, 31).getTime();
  const timeSpan = endDate - startDate;
  // Let's generate sorted by date
  const timestamps = [];
  for (let i = 0; i < count; i++) {
    // Generate dates with a bias towards later dates (growth trend)
    // We use a power distribution to make transactions denser in 2025/2026
    const factor = Math.pow(rng.next(), 0.85); 
    timestamps.push(startDate + factor * timeSpan);
  }
  timestamps.sort((a, b) => a - b);
  for (let i = 0; i < count; i++) {
    const timestamp = timestamps[i];
    const date = new Date(timestamp);
    
    // Formatting date as YYYY-MM-DD
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;
    // Select category, product, region, city details
    const category = rng.choice(Object.keys(PRODUCTS));
    const product = rng.choice(PRODUCTS[category]);
    const region = rng.choice(Object.keys(REGIONS));
    const location = rng.choice(REGIONS[region]);
    // Select customer
    const customer = rng.choice(CUSTOMERS);
    
    // Calculate new vs repeat customer dynamically
    let customerType = "New";
    if (customerHistory[customer.name]) {
      customerType = "Repeat";
    } else {
      customerHistory[customer.name] = true;
    }
    // Determine quantity with bias (higher quantity for cheaper items, lower for expensive tech)
    let quantity = 1;
    if (product.price < 50) {
      quantity = Math.floor(rng.between(2, 9));
    } else if (product.price < 200) {
      quantity = Math.floor(rng.between(1, 5));
    } else {
      quantity = Math.floor(rng.between(1, 3));
    }
    // Seasonality multiplier: Nov/Dec (holiday peak) gets +35% sales, Jan/Feb gets -15%
    const month = date.getMonth();
    let seasonalityMultiplier = 1.0;
    if (month === 10 || month === 11) { // Nov, Dec
      seasonalityMultiplier = 1.35;
    } else if (month === 0 || month === 1) { // Jan, Feb
      seasonalityMultiplier = 0.85;
    }
    // Multiplier for pricing slightly fluctuates for dynamic discount simulation
    // Let's say standard price, but maybe a 0-10% discount on some items
    const discountChance = rng.next();
    let discount = 0.0;
    if (discountChance > 0.7) {
      discount = Math.round(rng.between(0.05, 0.15) * 100) / 100; // 5%, 10%, 15% discount
    }
    const finalPrice = Math.round(product.price * (1 - discount) * 100) / 100;
    
    // Base unit growth: sales volume/order size increases over the years
    let growthMultiplier = 1.0;
    if (yyyy === 2025) {
      growthMultiplier = 1.15;
    } else if (yyyy === 2026) {
      growthMultiplier = 1.30;
    }
    const finalQty = Math.round(quantity * seasonalityMultiplier * growthMultiplier);
    const quantityAdjusted = finalQty < 1 ? 1 : finalQty;
    const revenue = Math.round(finalPrice * quantityAdjusted * 100) / 100;
    const totalCost = Math.round(product.cost * quantityAdjusted * 100) / 100;
    const profit = Math.round((revenue - totalCost) * 100) / 100;
    const orderId = `ORD-${yyyy}-${String(i + 1000).padStart(4, '0')}`;
    data.push({
      "Order ID": orderId,
      "Order Date": dateStr,
      "Customer Name": customer.name,
      "Segment": customer.segment,
      "Customer Type": customerType,
      "Product Name": product.name,
      "Category": category,
      "Region": region,
      "State": location.state,
      "City": location.city,
      "Latitude": location.lat,
      "Longitude": location.lng,
      "Quantity": quantityAdjusted,
      "Unit Price": finalPrice,
      "Unit Cost": product.cost,
      "Discount": discount,
      "Revenue": revenue,
      "Cost": totalCost,
      "Profit": profit
    });
  }
  return data;
}
// Global data array
const DEFAULT_TRANSACTIONS = generateMockData(600);
