import { IMAGES } from '../assets';

export const DEFAULT_PACKAGES = [
  {
    id: 'basic',
    name: 'Basic Service',
    subtitle: 'Essential care for daily driving',
    price: 1499,
    featured: false,
    features: [
      'Engine Oil & Filter Change',
      'Basic Inspection (30+ Points)',
      'Fluid Top-up',
      'Vehicle Health Report',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Service',
    subtitle: 'Complete care for better performance',
    price: 2999,
    featured: true,
    features: [
      'Everything in Basic Service',
      'Brake Inspection & Cleaning',
      'AC Check & Sanitization',
      'Battery Health Check',
      'Detailed Vehicle Report',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Service',
    subtitle: 'Comprehensive care for long-term health',
    price: 4999,
    featured: false,
    features: [
      'Everything in Standard Service',
      'Engine & System Diagnostic Scan',
      'Suspension & Steering Check',
      'Wheel Alignment & Balancing',
      'Priority Service & Warranty',
    ],
  },
];

export const DEFAULT_SERVICES = [
  {
    id: 'srv-1',
    slug: 'general-car-service',
    title: 'General Car Service',
    category: 'Periodic Maintenance',
    iconKey: 'general',
    image: IMAGES.serviceGeneral,
    price: 1999,
    duration: '2.5 Hours',
    shortDescription:
      'Complete 40-point vehicle inspection, fluid replenishment, filter cleaning, and preventive tune-up.',
    fullDescription:
      'Our flagship General Car Service keeps your vehicle performing at factory standards. Certified technicians inspect over 40 critical mechanical, electrical, and safety checkpoints, replace worn consumables, lubricate moving linkages, and deliver a transparent digital vehicle health report.',
    problems: [
      'Reduced fuel efficiency and sluggish throttle response',
      'Unusual engine vibrations or minor rattling noises',
      'Overdue periodic maintenance mileage interval',
      'Dashboard warning reminders or uneven idling',
    ],
    included: [
      '40-point mechanical and underbody safety inspection',
      'Engine oil top-up & air/cabin filter cleaning',
      'Coolant, brake fluid & windshield washer replenishment',
      'Throttle body cleaning & spark plug inspection',
      'Complete exterior foam wash & interior vacuuming',
    ],
    benefits: [
      'Extends engine longevity and preserves resale value',
      'Prevents costly roadside breakdowns through early detection',
      'Improves city & highway fuel economy by up to 12%',
      'Backed by our 6-month / 5,000 km service warranty',
    ],
    relatedSlugs: ['oil-filter-change', 'brake-repair', 'engine-diagnostics'],
  },
  {
    id: 'srv-2',
    slug: 'oil-filter-change',
    title: 'Oil & Filter Change',
    category: 'Engine & Fluids',
    iconKey: 'oil',
    image: IMAGES.serviceOil,
    price: 1299,
    duration: '45 Mins',
    shortDescription:
      'OEM-grade synthetic or semi-synthetic motor oil replacement with genuine oil filter swap.',
    fullDescription:
      'Clean motor oil is the lifeblood of your engine. We drain degraded sludge-prone oil, install an OEM-spec oil filter, and refill with certified high-mileage synthetic lubricants tailored to your car manufacturer viscosity rating.',
    problems: [
      'Dark, gritty oil on dipstick or low oil level warning',
      'Loud engine ticking sounds during cold starts',
      'Excessive exhaust smoke or burnt oil smell inside cabin',
      'Sluggish acceleration and elevated engine operating heat',
    ],
    included: [
      'Complete warm drain of old engine oil',
      'OEM-spec genuine oil filter replacement',
      'Manufacturer-recommended synthetic engine oil refill',
      'Drain plug washer replacement & leak inspection',
      'Oil service interval indicator reset',
    ],
    benefits: [
      'Minimizes internal piston and bearing friction',
      'Keeps turbochargers and timing chains lubricated cleanly',
      'Lowers harmful tailpipe emissions',
      'Quick 45-minute express bay turnaround',
    ],
    relatedSlugs: ['general-car-service', 'engine-diagnostics', 'ac-repair'],
  },
  {
    id: 'srv-3',
    slug: 'brake-repair',
    title: 'Brake Repair',
    category: 'Safety & Brakes',
    iconKey: 'brake',
    image: IMAGES.serviceBrake,
    price: 1499,
    duration: '1.5 Hours',
    shortDescription:
      'Precision brake pad replacement, rotor resurfacing, caliper servicing, and brake fluid flush.',
    fullDescription:
      'Your braking system demands zero compromise. Our brake specialists measure rotor runout and pad thickness with digital micrometers, service sticky caliper slide pins, bleed moisture-contaminated brake fluid, and road-test stopping distance.',
    problems: [
      'High-pitched squealing or grinding noises when braking',
      'Vibrating steering wheel or pulsing brake pedal',
      'Soft, spongy pedal feel requiring extra foot pressure',
      'Vehicle pulling to one side under braking',
    ],
    included: [
      'Front & rear brake pad wear and disc thickness check',
      'Caliper pin lubrication and dust boot inspection',
      'Brake drum cleaning and parking brake adjustment',
      'DOT-4 brake fluid moisture check & bleeding',
      'ABS sensor inspection & road safety test',
    ],
    benefits: [
      'Shorter, predictable emergency stopping distances',
      'Eliminates rotor warping and brake squeal',
      'Genuine OEM ceramic or low-dust friction pads',
      'Peace of mind in wet monsoon traffic',
    ],
    relatedSlugs: ['tire-wheel-care', 'suspension-repair', 'general-car-service'],
  },
  {
    id: 'srv-4',
    slug: 'battery-replacement',
    title: 'Battery Replacement',
    category: 'Electrical',
    iconKey: 'battery',
    image: IMAGES.serviceBattery,
    price: 3999,
    duration: '40 Mins',
    shortDescription:
      'Load testing, alternator charging diagnostics, terminal cleaning, and genuine warrantied batteries.',
    fullDescription:
      'Avoid getting stranded with a dead battery. We run digital conductance and starter-draw testing on your existing battery and alternator, neutralize terminal corrosion, and install fresh manufacturer-warrantied AGM or SMF batteries with memory-saver protection.',
    problems: [
      'Slow engine cranking or clicking sound when turning the key',
      'Dimming headlights and flickering infotainment screen',
      'Swollen battery casing or white acid corrosion on terminals',
      'Battery warning indicator illuminated on instrument cluster',
    ],
    included: [
      'Digital battery CCA & voltage health test',
      'Alternator output & starter motor draw check',
      'ECU memory-saver backup during battery swap',
      'Terminal anti-corrosion gel & clamp tightening',
      'Manufacturer warranty registration & old battery recycling',
    ],
    benefits: [
      'Instant cold-start reliability in all weather',
      'Protects sensitive onboard ECUs from voltage spikes',
      'Official manufacturer warranty up to 48 months',
      'Eco-friendly disposal of old lead-acid units',
    ],
    relatedSlugs: ['engine-diagnostics', 'general-car-service', 'ac-repair'],
  },
  {
    id: 'srv-5',
    slug: 'ac-repair',
    title: 'AC Repair',
    category: 'Climate Control',
    iconKey: 'ac',
    image: IMAGES.serviceAc,
    price: 1699,
    duration: '1.5 Hours',
    shortDescription:
      'AC refrigerant recharge, compressor testing, condenser wash, and anti-bacterial vent sanitization.',
    fullDescription:
      'Stay cool even in peak summer heat. Our certified AC technicians pressure-test your refrigerant lines with UV dye to eliminate leaks, clean clogged evaporator coils, sanitize cabin air ducts, and recharge R134a / R1234yf gas to exact weight specifications.',
    problems: [
      'Warm or weak airflow from dashboard AC vents',
      'Musty or damp odor when switching on the blower',
      'Loud compressor clutch clicking or rattling under hood',
      'AC cooling cuts off intermittently in traffic',
    ],
    included: [
      'High/low pressure manifold gauge diagnostics',
      'Nitrogen leak test & UV dye inspection',
      'Automated refrigerant recovery, vacuum & recharge',
      'Condenser fin wash & cooling fan performance test',
      'Anti-microbial evaporator & cabin filter sanitization',
    ],
    benefits: [
      'Rapid cabin cool-down even at 42°C ambient heat',
      'Fresh, allergen-free cabin air quality',
      'Reduces compressor strain and fuel draw',
      'Prevents costly evaporator coil replacement',
    ],
    relatedSlugs: ['general-car-service', 'battery-replacement', 'engine-diagnostics'],
  },
  {
    id: 'srv-6',
    slug: 'tire-wheel-care',
    title: 'Tire & Wheel Care',
    category: 'Wheels & Tires',
    iconKey: 'tire',
    image: IMAGES.serviceTire,
    price: 899,
    duration: '60 Mins',
    shortDescription:
      '3D laser wheel alignment, computerized spin balancing, tire rotation, and nitrogen inflation.',
    fullDescription:
      'Proper alignment and balanced wheels keep your car tracking straight and maximize tire lifespan. We use 3D optical alignment rigs and high-precision balancing weights to eliminate steering shimmy and prevent uneven shoulder wear.',
    problems: [
      'Steering wheel off-center or car drifting left/right',
      'Vibrations in steering wheel or seat above 80 km/h',
      'Feathered, scalloped, or uneven tire tread wear',
      'Recent pothole impact or curb hit',
    ],
    included: [
      '3D laser camber, caster & toe angle adjustment',
      '4-wheel computerized dynamic spin balancing',
      '5-tire rotation & tread depth measurement',
      'Nitrogen tire inflation & valve stem inspection',
      'Before-and-after alignment printout report',
    ],
    benefits: [
      'Up to 25% longer tire tread life',
      'Smoother, vibration-free highway cruising',
      'Lower rolling resistance and better mileage',
      'Crisper steering response around corners',
    ],
    relatedSlugs: ['suspension-repair', 'brake-repair', 'general-car-service'],
  },
  {
    id: 'srv-7',
    slug: 'engine-diagnostics',
    title: 'Engine Diagnostics',
    category: 'Diagnostics',
    iconKey: 'engine',
    image: IMAGES.serviceEngine,
    price: 999,
    duration: '50 Mins',
    shortDescription:
      'Full OEM-level OBD-II computerized fault scanning, live sensor telemetry, and root-cause report.',
    fullDescription:
      'Check Engine Light illuminated? Don’t guess—diagnose accurately. Our master diagnostic technicians connect dealer-grade OBD-II scanners to inspect every ECU module (Engine, Transmission, ABS, Airbag, BCM), analyze live fuel trim and O2 waveforms, and pinpoint exact faulty components.',
    problems: [
      'Check Engine, ABS, EPC, or Airbag warning light on',
      'Engine misfires, stalling, or rough idle at traffic stops',
      'Sudden drop in mileage or limp-home power mode',
      'Failed emission / PUC test readings',
    ],
    included: [
      'Full-system OEM OBD-II fault code scan & freeze-frame read',
      'Live sensor telemetry (MAF, O2, fuel rail pressure, ignition)',
      'Injector pulse & ignition coil resistance testing',
      'Vacuum & intake smoke leak check if needed',
      'Printed diagnostic findings & transparent repair estimate',
    ],
    benefits: [
      'Eliminates unnecessary part-swapping guesswork',
      'Saves thousands by isolating the true root cause',
      'Protects catalytic converter from unburnt fuel damage',
      'Diagnostic fee waived when paired with repair',
    ],
    relatedSlugs: ['oil-filter-change', 'general-car-service', 'battery-replacement'],
  },
  {
    id: 'srv-8',
    slug: 'suspension-repair',
    title: 'Suspension Repair',
    category: 'Suspension & Steering',
    iconKey: 'suspension',
    image: IMAGES.serviceSuspension,
    price: 2499,
    duration: '3 Hours',
    shortDescription:
      'Shock absorber replacement, strut mounts, lower arm bushes, ball joints, and steering rack care.',
    fullDescription:
      'Indian road potholes take a toll on struts, bushings, and tie-rod ends. Our suspension team places your vehicle on hydraulic lifts to inspect every chassis joint under load, restoring plush ride comfort, crisp cornering stability, and quiet cabin isolation.',
    problems: [
      'Clunking or knocking sounds over speed breakers and potholes',
      'Excessive bouncing after bumps or nose-dive when braking',
      'Oil leaking down strut bodies or torn rubber dust boots',
      'Loose play in steering wheel or uneven tire wear',
    ],
    included: [
      'Front & rear shock absorber / strut leak and rebound test',
      'Lower control arm bushes, ball joints & link rods check',
      'Tie-rod ends, steering rack boots & axle CV joints check',
      'Torque-wrench tightening to factory chassis specs',
      'Post-repair test drive & wheel toe alignment check',
    ],
    benefits: [
      'Restores factory ride comfort and noise isolation',
      'Improves wet-road tire contact and braking stability',
      'Protects tires from rapid camber wear',
      'Genuine Monroe, Gabriel & OEM suspension parts',
    ],
    relatedSlugs: ['tire-wheel-care', 'brake-repair', 'general-car-service'],
  },
];

export const DEFAULT_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Rohit Sharma',
    vehicle: 'Honda City ZX',
    rating: 5,
    quote: 'Excellent service and very professional staff. My car feels like new again!',
    avatar: IMAGES.customer1,
    enabled: true,
    createdAt: '2026-11-12',
  },
  {
    id: 'test-2',
    name: 'Priya Das',
    vehicle: 'Hyundai Creta SX',
    rating: 5,
    quote: 'Quick, reliable and transparent service. Highly recommended!',
    avatar: IMAGES.customer2,
    enabled: true,
    createdAt: '2026-11-28',
  },
  {
    id: 'test-3',
    name: 'Amit Verma',
    vehicle: 'Maruti Suzuki Swift',
    rating: 5,
    quote: 'Great experience! Affordable pricing and top-quality work.',
    avatar: IMAGES.customer3,
    enabled: true,
    createdAt: '2026-12-05',
  },
  {
    id: 'test-4',
    name: 'Sneha Chatterjee',
    vehicle: 'Tata Nexon EV Max',
    rating: 5,
    quote:
      'Booked AC service and wheel alignment online. Doorstep pickup was right on time and the digital inspection report was crystal clear.',
    avatar: IMAGES.customer4,
    enabled: true,
    createdAt: '2026-12-14',
  },
];

export const DEFAULT_BLOG_POSTS = [
  {
    id: 'blog-1',
    slug: 'essential-engine-oil-change-guide',
    title: 'How Often Should You Change Your Engine Oil? The Complete 2026 Guide',
    category: 'Maintenance',
    author: 'Rajesh Nair',
    date: '2026-12-10',
    readTime: '5 min read',
    image: IMAGES.serviceOil,
    published: true,
    excerpt:
      'Discover why city stop-and-go driving changes your oil life dramatically and how synthetic lubricants protect modern turbocharged engines.',
    content: `Routine engine oil replacement is the single highest-ROI maintenance habit any car owner can follow. While modern full-synthetic motor oils advertise 10,000 to 15,000 km drain intervals, severe city driving conditions—frequent idling in traffic, short trips under 10 km, high ambient dust, and bumper-to-bumper heat—break down oil additives much earlier.

When oil oxidizes, it loses viscosity stability and forms carbon sludge around piston rings and variable valve timing solenoids. Always check your dipstick every 1,500 km: healthy oil appears translucent amber, while thick tar-like black oil with a fuel smell signals an immediate change is overdue.

At AutoCare, every oil service uses manufacturer-certified 0W-20, 5W-30, or 5W-40 synthetic blends paired with OEM-grade oil filters so your engine stays quiet, responsive, and fuel-efficient.`,
  },
  {
    id: 'blog-2',
    slug: 'five-warning-signs-brake-pads-need-replacement',
    title: '5 Warning Signs Your Car Brakes Need Immediate Attention',
    category: 'Safety',
    author: 'Vikram Singh',
    date: '2026-12-02',
    readTime: '4 min read',
    image: IMAGES.serviceBrake,
    published: true,
    excerpt:
      'Don’t wait for metal-on-metal grinding. Learn the subtle pedal and acoustic clues that indicate worn brake pads or warped rotors.',
    content: `Your brakes work harder than almost any mechanical subsystem on your car, converting hundreds of horsepower of kinetic energy into heat thousands of times each month. Catching pad wear early protects your brake discs (rotors) and keeps stopping distances safe.

Watch out for these five warning signs:
1. Metallic squealing when pressing the pedal (built-in wear indicator tab).
2. Steering wheel shimmy during highway deceleration (uneven or heat-warped rotors).
3. Spongy or low brake pedal travel (air or moisture in DOT-4 brake fluid).
4. Car pulling noticeably left or right under braking (seized caliper slide pin).
5. Deep grinding vibration (pad material completely gone—stop driving immediately).

Book a Brake Repair inspection with AutoCare to get micrometer disc readings and genuine low-dust ceramic pads fitted in under 90 minutes.`,
  },
  {
    id: 'blog-3',
    slug: 'obd2-engine-diagnostics-explained',
    title: 'Check Engine Light On? What Modern OBD-II Diagnostics Actually Reveal',
    category: 'Diagnostics',
    author: 'Vikram Singh',
    date: '2026-11-22',
    readTime: '6 min read',
    image: IMAGES.blogGarage,
    published: true,
    excerpt:
      'A blinking vs steady Check Engine Light means very different things. Here is how technicians read live sensor waveforms beyond basic fault codes.',
    content: `Seeing the amber engine icon light up on your dashboard can feel stressful—especially when the car still seems to drive normally. A steady Check Engine Light usually indicates an emissions or fuel-trim sensor fault (such as a loose fuel cap, aging oxygen sensor, or dirty MAF sensor), while a flashing light warns of an active misfire that can rapidly overheat and damage your catalytic converter.

Simply reading a generic P-code is only step one. True diagnostics examine live short-term and long-term fuel trims, ignition coil secondary waveforms, and intake manifold vacuum pressure to identify the exact failed part rather than blindly replacing expensive sensors.

Our diagnostic bay utilizes dealer-grade multi-brand OBD-II scanners to deliver pinpoint troubleshooting and transparent cost estimates before any wrench turns.`,
  },
  {
    id: 'blog-4',
    slug: 'summer-monsoon-ac-and-tire-prep',
    title: 'Preparing Your Car AC & Tires for Peak Heat and Monsoon Downpours',
    category: 'Seasonal Care',
    author: 'Ananya Chatterjee',
    date: '2026-11-15',
    readTime: '4 min read',
    image: IMAGES.blogWorkshop,
    published: true,
    excerpt:
      'From checking tire tread depth for hydroplaning safety to sanitizing musty AC evaporator coils, follow this seasonal readiness checklist.',
    content: `Extreme summer heat and sudden monsoon storms place intense demands on your vehicle’s climate control, electrical system, and rubber tires. Before seasonal weather hits, check tire tread depth across all four grooves—anything below 2.5 mm dramatically increases hydroplaning risk on wet roads.

Meanwhile, high humidity encourages fungal growth inside dark AC evaporator boxes, causing musty odors and allergies. A thorough AC sanitization, condenser fin rinse, wiper blade replacement, and battery load check ensures effortless comfort and visibility in every condition.`,
  },
  {
    id: 'blog-5',
    slug: 'wheel-alignment-vs-balancing-difference',
    title: 'Wheel Alignment vs. Wheel Balancing: Why Your Car Needs Both',
    category: 'Maintenance',
    author: 'Suresh Kulkarni',
    date: '2026-11-04',
    readTime: '4 min read',
    image: IMAGES.serviceTire,
    published: true,
    excerpt:
      'Often confused by drivers, alignment adjusts suspension angles while balancing eliminates high-speed wheel vibration. Learn when to schedule each.',
    content: `Many drivers use "wheel alignment" and "wheel balancing" interchangeably, yet they solve two completely different issues. Wheel balancing corrects minute weight imbalances around a tire and alloy rim assembly using precision counterweights—fixing steering wheel vibrations felt between 70 and 100 km/h.

Wheel alignment, on the other hand, adjusts your suspension camber, caster, and toe angles back to manufacturer geometry after hitting potholes or replacing suspension arms—fixing drifting steering and premature inner/outer tire edge wear. At AutoCare, we recommend checking both every 10,000 km.`,
  },
  {
    id: 'blog-6',
    slug: 'signs-car-battery-failing-early',
    title: 'How to Spot a Weak Car Battery Before It Leaves You Stranded',
    category: 'Safety',
    author: 'Rajesh Nair',
    date: '2026-10-21',
    readTime: '3 min read',
    image: IMAGES.blogRepair,
    published: true,
    excerpt:
      'Most automotive batteries give subtle warnings weeks before dying completely. Know the voltage numbers and cranking symptoms to watch.',
    content: `Modern vehicles pack dozens of electronic modules, start-stop systems, and infotainment screens that depend on stable 12.6V battery power. Average battery lifespan in hot urban climates ranges from 3 to 4 years.

If your starter cranks noticeably slower in the morning, headlights dim at idle, or your auto start-stop stops engaging, get a free conductance load test at AutoCare. Checking alternator charging output (13.8V–14.4V) alongside battery Cold Cranking Amps prevents surprise breakdowns.`,
  },
];

export const DEFAULT_CUSTOMERS = [
  {
    id: 'CUST-1001',
    name: 'Rohit Sharma',
    email: 'rohit.sharma@example.com',
    phone: '9830112233',
    address: '45 Ballygunge Circular Road',
    city: 'Kolkata',
    pinCode: '700019',
    createdAt: '2026-11-10',
  },
  {
    id: 'CUST-1002',
    name: 'Priya Das',
    email: 'priya.das@example.com',
    phone: '9874556677',
    address: '18 Sector III, Salt Lake',
    city: 'Kolkata',
    pinCode: '700106',
    createdAt: '2026-11-24',
  },
  {
    id: 'CUST-1003',
    name: 'Amit Verma',
    email: 'amit.verma@example.com',
    phone: '9051223344',
    address: '72 Park Street, Mullick Bazar',
    city: 'Kolkata',
    pinCode: '700016',
    createdAt: '2026-12-01',
  },
  {
    id: 'CUST-1004',
    name: 'Sneha Chatterjee',
    email: 'sneha.c@example.com',
    phone: '9831998877',
    address: '104 New Town Action Area I',
    city: 'Kolkata',
    pinCode: '700156',
    createdAt: '2026-12-12',
  },
];

export const DEFAULT_BOOKINGS = [
  {
    id: 'AC-2026-101',
    customerId: 'CUST-1001',
    customerName: 'Rohit Sharma',
    email: 'rohit.sharma@example.com',
    phone: '9830112233',
    address: '45 Ballygunge Circular Road',
    city: 'Kolkata',
    pinCode: '700019',
    carBrand: 'Honda',
    carModel: 'City ZX',
    registrationNumber: 'WB 06 AB 4521',
    fuelType: 'Petrol',
    manufacturingYear: '2022',
    serviceCategory: 'Periodic Maintenance',
    packageId: 'standard',
    packageName: 'Standard Service',
    additionalServices: ['Tire & Wheel Care'],
    preferredDate: '2026-12-24',
    timeSlot: '10:30 AM - 12:00 PM',
    pickupDrop: 'Free Doorstep Pickup & Drop-off',
    notes: 'Slight vibration above 85 km/h, please balance front wheels.',
    estimatedAmount: 3898,
    status: 'Service in Progress',
    createdAt: '2026-12-21T09:15:00.000Z',
  },
  {
    id: 'AC-2026-102',
    customerId: 'CUST-1002',
    customerName: 'Priya Das',
    email: 'priya.das@example.com',
    phone: '9874556677',
    address: '18 Sector III, Salt Lake',
    city: 'Kolkata',
    pinCode: '700106',
    carBrand: 'Hyundai',
    carModel: 'Creta SX',
    registrationNumber: 'WB 02 CD 8890',
    fuelType: 'Diesel',
    manufacturingYear: '2023',
    serviceCategory: 'Climate Control',
    packageId: 'basic',
    packageName: 'Basic Service',
    additionalServices: ['AC Repair'],
    preferredDate: '2026-12-25',
    timeSlot: '09:00 AM - 10:30 AM',
    pickupDrop: 'Self Drop-off at AutoCare Workshop',
    notes: 'AC vent sanitization and blower check requested.',
    estimatedAmount: 3198,
    status: 'Booking Confirmed',
    createdAt: '2026-12-22T11:40:00.000Z',
  },
  {
    id: 'AC-2026-103',
    customerId: 'CUST-1003',
    customerName: 'Amit Verma',
    email: 'amit.verma@example.com',
    phone: '9051223344',
    address: '72 Park Street, Mullick Bazar',
    city: 'Kolkata',
    pinCode: '700016',
    carBrand: 'Maruti Suzuki',
    carModel: 'Swift ZXi',
    registrationNumber: 'WB 04 EF 3102',
    fuelType: 'Petrol',
    manufacturingYear: '2021',
    serviceCategory: 'Safety & Brakes',
    packageId: '',
    packageName: '',
    additionalServices: ['Brake Repair', 'Oil & Filter Change'],
    preferredDate: '2026-12-20',
    timeSlot: '02:30 PM - 04:00 PM',
    pickupDrop: 'Free Doorstep Pickup & Drop-off',
    notes: 'Front brake squeal noticed in stop-and-go traffic.',
    estimatedAmount: 2798,
    status: 'Completed',
    createdAt: '2026-12-18T14:20:00.000Z',
  },
  {
    id: 'AC-2026-104',
    customerId: 'CUST-1004',
    customerName: 'Sneha Chatterjee',
    email: 'sneha.c@example.com',
    phone: '9831998877',
    address: '104 New Town Action Area I',
    city: 'Kolkata',
    pinCode: '700156',
    carBrand: 'Tata Motors',
    carModel: 'Nexon XZ+',
    registrationNumber: 'WB 08 GH 7744',
    fuelType: 'Petrol',
    manufacturingYear: '2024',
    serviceCategory: 'Comprehensive',
    packageId: 'premium',
    packageName: 'Premium Service',
    additionalServices: [],
    preferredDate: '2026-12-23',
    timeSlot: '12:00 PM - 01:30 PM',
    pickupDrop: 'Free Doorstep Pickup & Drop-off',
    notes: 'Preparing for long highway trip.',
    estimatedAmount: 4999,
    status: 'Ready for Delivery',
    createdAt: '2026-12-20T16:10:00.000Z',
  },
];

export const DEFAULT_CONTACT_MESSAGES = [
  {
    id: 'MSG-101',
    name: 'Arjun Sen',
    email: 'arjun.sen@example.com',
    phone: '9830445566',
    subject: 'Corporate Fleet Servicing Inquiry',
    message: 'Hi AutoCare team, we operate 8 company sedans in Salt Lake Sector V and are looking for a monthly maintenance plan.',
    createdAt: '2026-12-20T10:30:00.000Z',
  },
];

export const DEFAULT_NEWSLETTER_SUBSCRIBERS = [
  {
    id: 'SUB-101',
    email: 'rohit.sharma@example.com',
    subscribedAt: '2026-11-12T08:00:00.000Z',
  },
  {
    id: 'SUB-102',
    email: 'priya.das@example.com',
    subscribedAt: '2026-11-28T13:15:00.000Z',
  },
];

export const DEFAULT_ADMIN_SETTINGS = {
  companyName: 'AutoCare',
  tagline: 'Car Service & Repair',
  email: 'support@autocare.com',
  phone: '+91 98765 43210',
  address: '123 Auto Street, Salt Lake, Kolkata – 700091',
  city: 'Kolkata, India',
  businessHours: 'Mon – Sat: 9:00 AM – 7:00 PM',
  logoUrl: '',
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    linkedin: 'https://linkedin.com',
  },
  packages: DEFAULT_PACKAGES,
};

export const TEAM_MEMBERS = [
  {
    id: 'tm-1',
    name: 'Rajesh Nair',
    role: 'Master Mechanic',
    department: 'Expert Mechanics',
    experience: '16+ Years Exp.',
    image: IMAGES.teamTech,
    bio: 'ASE & OEM-certified powertrain specialist overseeing major engine rebuilds, timing systems, and high-precision mechanical overhauls.',
  },
  {
    id: 'tm-2',
    name: 'Vikram Singh',
    role: 'Senior Diagnostic Technician',
    department: 'Senior Technicians',
    experience: '12+ Years Exp.',
    image: IMAGES.team1,
    bio: 'Expert in European and Asian OBD-II fault tracing, CAN-bus electronics, hybrid battery diagnostics, and sensor calibration.',
  },
  {
    id: 'tm-3',
    name: 'Ananya Chatterjee',
    role: 'Lead Service Advisor',
    department: 'Service Advisors',
    experience: '9+ Years Exp.',
    image: IMAGES.customer2,
    bio: 'Dedicated to transparent estimates, proactive progress updates, and ensuring every customer understands their inspection report.',
  },
  {
    id: 'tm-4',
    name: 'Suresh Kulkarni',
    role: 'Workshop Manager',
    department: 'Workshop Managers',
    experience: '15+ Years Exp.',
    image: IMAGES.team4,
    bio: 'Leads daily bay scheduling, 40-point final quality control audits, and genuine spare-part sourcing across all AutoCare bays.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    category: 'General Questions',
    question: 'Do you service all car brands including luxury vehicles?',
    answer:
      'Yes! AutoCare services Maruti Suzuki, Hyundai, Tata, Mahindra, Honda, Toyota, Kia, Volkswagen, Skoda, BMW, Mercedes-Benz, Audi, and more using brand-specific diagnostic scanners and OEM-grade parts.',
  },
  {
    id: 'faq-2',
    category: 'General Questions',
    question: 'Do you use genuine OEM spare parts and lubricants?',
    answer:
      'Absolutely. Every filter, brake pad, belt, battery, and synthetic oil comes directly from authorized OEM and OES distributors, accompanied by full invoice transparency and manufacturer warranty.',
  },
  {
    id: 'faq-3',
    category: 'Booking',
    question: 'How do I book a car service or doorstep pickup?',
    answer:
      'Use our Book a Service wizard or the quick booking bar on the homepage. Pick your vehicle details, service package, preferred date and time slot, and choose Free Doorstep Pickup & Drop-off.',
  },
  {
    id: 'faq-4',
    category: 'Booking',
    question: 'Can I track or cancel my booking online?',
    answer:
      'Yes! Visit the Track Booking page and enter your unique Booking ID (e.g., AC-2026-101) along with your registered mobile number to see live 7-stage workshop progress or cancel an upcoming slot.',
  },
  {
    id: 'faq-5',
    category: 'Pricing',
    question: 'Are there any hidden charges beyond the package price?',
    answer:
      'Never. Package prices include listed labor, consumables, and inspection. If our technicians uncover any additional worn component during inspection, we share photos and an exact quote for your approval before performing extra work.',
  },
  {
    id: 'faq-6',
    category: 'Pricing',
    question: 'Is pickup and drop-off really free?',
    answer:
      'Yes, doorstep vehicle pickup and drop-off within city service limits is complimentary on all Standard, Premium, and scheduled periodic packages.',
  },
  {
    id: 'faq-7',
    category: 'Car Servicing',
    question: 'How long does a typical car service take?',
    answer:
      'Express Oil & Filter changes take 45–60 minutes. A Standard Service is normally completed within 3 to 4 hours, with same-day delivery guaranteed for morning bookings.',
  },
  {
    id: 'faq-8',
    category: 'Car Servicing',
    question: 'Will servicing at AutoCare void my manufacturer warranty?',
    answer:
      'No. Because we follow manufacturer service schedules and install OEM-equivalent parts and fluids, your factory vehicle warranty remains completely protected.',
  },
  {
    id: 'faq-9',
    category: 'Warranty',
    question: 'What warranty do you provide on services and repairs?',
    answer:
      'All periodic services and mechanical repairs carry a 6-month / 5,000 km AutoCare workmanship warranty, while batteries and select parts include up to 48 months OEM warranty.',
  },
  {
    id: 'faq-10',
    category: 'Payments',
    question: 'What payment methods do you accept?',
    answer:
      'You can pay upon delivery after inspecting your vehicle via UPI, Credit/Debit cards, Net Banking, or Cash—with zero advance payment required at the time of online booking.',
  },
];

export const SEED_DATA = {
  services: DEFAULT_SERVICES,
  testimonials: DEFAULT_TESTIMONIALS,
  blogPosts: DEFAULT_BLOG_POSTS,
  customers: DEFAULT_CUSTOMERS,
  bookings: DEFAULT_BOOKINGS,
  contactMessages: DEFAULT_CONTACT_MESSAGES,
  newsletterSubscribers: DEFAULT_NEWSLETTER_SUBSCRIBERS,
  adminSettings: DEFAULT_ADMIN_SETTINGS,
};
