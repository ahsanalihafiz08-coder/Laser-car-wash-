import { ServiceItem, PackageItem, GalleryItem, ReviewItem } from '../types';

export const BUSINESS_INFO = {
  name: 'Laser Car Wash',
  category: 'Car Wash & Automotive Detailing',
  phone: '+971 58 589 2262',
  phoneFormatted: '+971 58 589 2262',
  phoneRaw: '+971585892262',
  whatsappRaw: '971585892262',
  email: 'a.alali.38107@gmail.com',
  instagramUrl: 'https://www.instagram.com/lasercarwash?igsh=c3pwNHVtcXhoYnRr',
  address: 'Al Ittihad St - Al Neefah - Al Ramlah2 - Emirate of Umm Al Quwain - United Arab Emirates',
  shortAddress: 'Al Ittihad St, Al Ramlah 2, Umm Al Quwain, UAE',
  totalReviews: 360,
  rating: 4.6,
  hours: 'Open 24 Hours (Daily)',
  googleMapsUrl: 'https://maps.app.goo.gl/L4GJmodykmdUN1f6A',
  coordinates: {
    lat: 25.5653,
    lng: 55.5533
  }
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'exterior-wash',
    name: 'Exterior Wash',
    shortDesc: 'Deep exterior cleaning for a fresh, spotless finish.',
    fullDesc: 'High-pressure pre-rinse, pH-balanced active body wash, wheel and rim blast, and gentle microfiber hand drying for unmatched clarity.',
    iconName: 'Droplets',
    imageUrl: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80',
    pricingLabel: 'Contact us for pricing',
    duration: '20 - 30 Mins',
    features: [
      'High-pressure dual rinse',
      'Microfiber hand drying',
      'Wheel & tire surface clean',
      'Crystal streak-free glass'
    ]
  },
  {
    id: 'interior-cleaning',
    name: 'Interior Cleaning',
    shortDesc: 'Detailed cleaning for a clean and comfortable cabin.',
    fullDesc: 'Complete deep interior vacuuming, dashboard and console sanitization, AC vent dusting, and floor mat rejuvenation.',
    iconName: 'Sparkles',
    imageUrl: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=80',
    pricingLabel: 'Contact us for pricing',
    duration: '30 - 45 Mins',
    features: [
      'Deep cabin vacuuming',
      'Dashboard & console wipe-down',
      'Interior glass treatment',
      'Odor neutralizer & fresh fragrance'
    ]
  },
  {
    id: 'full-car-wash',
    name: 'Full Car Wash',
    shortDesc: 'Complete interior and exterior cleaning.',
    fullDesc: 'The complete care package combining our thorough exterior power wash with comprehensive cabin cleaning for total refreshment.',
    iconName: 'Car',
    imageUrl: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80',
    pricingLabel: 'Contact us for pricing',
    popular: true,
    duration: '45 - 60 Mins',
    features: [
      'Comprehensive exterior wash',
      'Full cabin interior vacuum & wipe',
      'Tire shine & rim degreasing',
      'Door jambs & boot cleaning'
    ]
  },
  {
    id: 'premium-wash',
    name: 'Premium Wash',
    shortDesc: 'Enhanced cleaning and finishing for a superior shine.',
    fullDesc: 'Specially engineered wash formula with paint gloss enhancers, hydrophobic water-sheeting rinse, and long-lasting wheel dressing.',
    iconName: 'Zap',
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    pricingLabel: 'Contact us for pricing',
    duration: '50 - 70 Mins',
    features: [
      'Hydrophobic gloss rinse',
      'Precision wheel detailing & dressing',
      'Deep leather & trim conditioning',
      'Paint clarity enhancement'
    ]
  },
  {
    id: 'foam-wash',
    name: 'Foam Wash',
    shortDesc: 'Thorough foam-based cleaning to help remove dirt and grime.',
    fullDesc: 'Dense snow foam blanket encapsulates abrasive desert road dirt and sand particles, lifting them safely off clear coat without swirl marks.',
    iconName: 'Waves',
    imageUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
    pricingLabel: 'Contact us for pricing',
    duration: '35 - 45 Mins',
    features: [
      'Dense active snow foam pre-soak',
      'Zero-scratch touchless dirt lift',
      'Underbody & wheel-arch rinse',
      'De-ionized water finish'
    ]
  },
  {
    id: 'vehicle-detailing',
    name: 'Vehicle Detailing',
    shortDesc: 'Detailed care for customers looking for an extra level of finish.',
    fullDesc: 'Comprehensive multi-stage machine paint polish, headlight restoration, leather conditioning, engine bay detailing, and paint sealant.',
    iconName: 'ShieldCheck',
    imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
    pricingLabel: 'Contact us for pricing',
    duration: '2 - 4 Hours',
    features: [
      'Multi-stage paint correction & glaze',
      'Deep leather steam treatment',
      'Engine compartment cleaning',
      'Long-term protective coating'
    ]
  }
];

export const PACKAGES_DATA: PackageItem[] = [
  {
    id: 'essential',
    name: 'Essential',
    subtitle: 'Quick & Effective',
    description: 'For a quick professional clean.',
    pricingLabel: 'Contact us for pricing',
    ctaText: 'Ask About This Package',
    idealFor: 'Weekly maintenance & fast routine care',
    features: [
      'High-pressure exterior wash',
      'Wheel & rim pressure rinse',
      'Microfiber lint-free drying',
      'Quick interior vacuum & dust wipe',
      'Streak-free glass cleaner'
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Enhanced Deep Clean',
    description: 'For a deeper clean and enhanced finish.',
    pricingLabel: 'Contact us for pricing',
    ctaText: 'Ask About This Package',
    isPopular: true,
    idealFor: 'Bi-weekly luxury vehicle maintenance',
    features: [
      'Active snow foam pre-soak treatment',
      'Complete deep cabin interior detailing',
      'Hydrophobic paint gloss booster',
      'Tire conditioning & gloss dressing',
      'Door jambs, boot, & trunk cleaning',
      'AC vent antibacterial freshener'
    ]
  },
  {
    id: 'complete',
    name: 'Complete',
    subtitle: 'Ultimate Total Care',
    description: 'For customers wanting comprehensive car care.',
    pricingLabel: 'Contact us for pricing',
    ctaText: 'Ask About This Package',
    idealFor: 'Total vehicle rejuvenation & showroom look',
    features: [
      'Full exterior & multi-stage foam bath',
      'Interior deep steam & leather conditioning',
      'Engine bay detail & degreasing',
      'Protective clear coat sealant',
      'Wheel barrel & brake caliper deep clean',
      '30-day hydrophobic protective shield'
    ]
  }
];

export const WHY_CHOOSE_DATA = [
  {
    id: 'pro-service',
    title: 'Professional Service',
    description: 'A clean and professional car wash experience handled by trained automotive care specialists.',
    icon: 'Sparkles',
    highlight: 'Trained Team'
  },
  {
    id: 'attention-detail',
    title: 'Attention to Detail',
    description: 'Careful cleaning focused on a quality finish from paint surfaces down to wheels and door edges.',
    icon: 'CheckCircle2',
    highlight: 'Zero Compromise'
  },
  {
    id: 'convenient-location',
    title: 'Convenient Location',
    description: 'Easy-to-find location on Al Ittihad St in Al Ramlah 2, Umm Al Quwain with smooth drive-in access.',
    icon: 'MapPin',
    highlight: 'Al Ittihad St, UAQ'
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction',
    description: 'Trusted by hundreds of motorists across the UAE with 360 reviews and a 4.6 rating.',
    icon: 'Star',
    highlight: '⭐ 4.6 (360 Reviews)'
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Arrive',
    description: 'Bring your vehicle to Laser Car Wash on Al Ittihad St in Umm Al Quwain.',
    icon: 'MapPin',
    detail: 'Comfortable waiting lounge & smooth drive-in reception'
  },
  {
    step: '02',
    title: 'Choose',
    description: 'Select the service that fits your needs with advice from our specialists.',
    icon: 'SlidersHorizontal',
    detail: 'Flexible options from fast wash to complete detailing'
  },
  {
    step: '03',
    title: 'Clean',
    description: 'Our team takes care of your vehicle using modern equipment & gentle solutions.',
    icon: 'Sparkles',
    detail: 'pH-neutral foam, microfiber tools & laser precision'
  },
  {
    step: '04',
    title: 'Shine',
    description: 'Drive away with a cleaner, fresher, showroom-ready vehicle.',
    icon: 'Zap',
    detail: 'Spotless exterior clarity and revitalized interior'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'High-Gloss Luxury Sedan Finish',
    category: 'Finished Cars',
    imageUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=700&q=75',
    description: 'Deep mirror reflection after a multi-stage laser premium gloss treatment.'
  },
  {
    id: 'g-2',
    title: 'Active Snow Foam Bath',
    category: 'Exterior Wash',
    imageUrl: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=700&q=75',
    description: 'Thick snow foam lifting dust and road dirt without paint abrasion.'
  },
  {
    id: 'g-3',
    title: 'Detailed Leather & Dashboard Cleaning',
    category: 'Interior',
    imageUrl: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=700&q=75',
    description: 'Complete cabin sanitization, leather conditioning, and dust removal.'
  },
  {
    id: 'g-4',
    title: 'Paint Correction & Buffing',
    category: 'Detailing',
    imageUrl: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=700&q=75',
    description: 'Precision machine polishing restoring factory paint depth and removing swirls.'
  },
  {
    id: 'g-5',
    title: 'Hydrophobic Water Beading Effect',
    category: 'Exterior Wash',
    imageUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=700&q=75',
    description: 'Protective water-sheeting seal that repels rain and road grime.'
  },
  {
    id: 'g-6',
    title: 'Spotless Sports Coupe Presentation',
    category: 'Finished Cars',
    imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=75',
    description: 'Delivered back to customer in immaculate showroom condition.'
  },
  {
    id: 'g-7',
    title: 'Wheel & Caliper High-Pressure Blast',
    category: 'Exterior Wash',
    imageUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=700&q=75',
    description: 'Intense brake dust breakdown and glossy tire protection.'
  },
  {
    id: 'g-8',
    title: 'Engine Bay & Underhood Detailing',
    category: 'Detailing',
    imageUrl: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=700&q=75',
    description: 'Safe grease removal and plastic trim conditioning in the engine bay.'
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'sami belhaj',
    vehicle: 'Verified Google Review',
    rating: 5,
    date: 'Google Review',
    comment: 'My favorite and only car wash since I moved to Umm Al Quwain ❤️❤️❤️ keep up the good work 🙏',
    verified: true,
    serviceUsed: 'Car Wash'
  },
  {
    id: 'rev-2',
    author: 'Jenny Johnson',
    vehicle: 'Verified Google Review',
    rating: 5,
    date: 'Google Review',
    comment: "Super super super! We got our Jeep stuck in the mud and it was incredibly dirty. We went here to get it cleaned but also clean out the wheels because of the packed mud. The manager took incredible care and made sure we were taken care of. So grateful for everyone's help.",
    verified: true,
    serviceUsed: 'Car Wash & Wheel Clean'
  },
  {
    id: 'rev-3',
    author: 'Zain Zain',
    vehicle: 'Verified Google Review',
    rating: 5,
    date: 'Google Review',
    comment: 'Good.all staff are Stars .speed nice wash also oil change reasonable price .car polish also very very good',
    verified: true,
    serviceUsed: 'Wash & Polish'
  },
  {
    id: 'rev-4',
    author: 'Sandrine M',
    vehicle: 'Verified Google Review',
    rating: 5,
    date: 'Google Review',
    comment: 'Thank you so much for this SUPER amazing service, very detailed in the cleaning as well as being quick ! Amazing technology and totally worth it. Highly recommended ❤️🙏⭐⭐⭐⭐⭐',
    verified: true,
    serviceUsed: 'Full Car Wash'
  },
  {
    id: 'rev-5',
    author: 'Humaid Bin Hamed',
    vehicle: 'Verified Google Review',
    rating: 5,
    date: 'Google Review',
    comment: 'The Fastest Carwash in Umm Al Quwain. Wash your car in 5 minutes only ! Full Car wash steps for your car',
    verified: true,
    serviceUsed: 'Express Full Wash'
  },
  {
    id: 'rev-6',
    author: 'Abdulla Al aki',
    vehicle: 'Verified Google Review',
    rating: 5,
    date: 'Google Review',
    comment: 'This place has very fast cleaning it made my car shine.a',
    verified: true,
    serviceUsed: 'Fast Cleaning & Shine'
  }
];
