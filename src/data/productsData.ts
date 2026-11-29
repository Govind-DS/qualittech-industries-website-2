// Auto-generated Product Catalog for Qualitech Industries
// Contains 52 verified manufactured components categorized and photographed at Hosur Works

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  categoryName: string;
  image: string;
  code: string;
  application: string;
  description: string;
  material: string;
  process: string;
  finish: string;
  standard: string;
  highlights: string[];
  isFeatured?: boolean;
}

export interface ProductCategoryMeta {
  id: string;
  name: string;
  badge: string;
  count: number;
  description: string;
}

export const PRODUCT_CATEGORIES: ProductCategoryMeta[] = [
  {
    "id": "all",
    "name": "All Components",
    "badge": "52 Verified Parts",
    "count": 52,
    "description": "Explore all 52 manufactured components spanning safety crash protection, heavy chassis fabrication, battery frameworks, and precision commercial vehicle stampings."
  },
  {
    "id": "fupd-rupd",
    "name": "FUPD & RUPD Systems",
    "badge": "Safety AIS-069 / AIS-070",
    "count": 5,
    "description": "Front and rear underrun protection beams, mounting brackets, and suspension mounts for Ashok Leyland BOSS, Ecomet, and Modular Bus Platforms."
  },
  {
    "id": "eats-covers",
    "name": "EATS Heat Shields",
    "badge": "Genuine OEM Embossed",
    "count": 1,
    "description": "Deep-drawn stamped thermal shields and exhaust after-treatment covers featuring the authentic embossed Ashok Leyland manufacturer crest."
  },
  {
    "id": "battery-structures",
    "name": "Battery & Spare Wheel",
    "badge": "Chassis Sub-Assemblies",
    "count": 10,
    "description": "Heavy-duty tubular battery frames, cradles, winch-driven spare tire carrier assemblies, and under-chassis support rails."
  },
  {
    "id": "cross-members",
    "name": "Cross Members & Fuel Tank",
    "badge": "Main Frame Structure",
    "count": 9,
    "description": "Transverse structural chassis cross members, box beams, and curved diesel fuel tank saddle mounting brackets for medium and heavy commercial haulage."
  },
  {
    "id": "cabin-parts",
    "name": "Cabin Components",
    "badge": "Precision Stamped Parts",
    "count": 13,
    "description": "Deep-drawn cabin brackets, tilt lock brackets, A-pillar structural reinforcements, air spring upper mounts, and floor cross beams."
  },
  {
    "id": "brackets",
    "name": "Mounting Brackets",
    "badge": "Welded & Powder Coated",
    "count": 14,
    "description": "Precision CNC formed, robotic welded, and electrostatic powder-coated structural brackets, flange mounts, fork lugs, and gusseted brackets."
  }
];

export const ALL_PRODUCTS: ProductItem[] = [
  {
    "id": "fupd-01",
    "name": "Ashok Leyland BOSS \u2013 Front Underrun Protection (FUPD) Bracket",
    "category": "fupd-rupd",
    "categoryName": "FUPD & RUPD Systems",
    "image": "/images/products/fupd-rupd/boss-fupd-bracket.png",
    "code": "PART #720394 / F6002243",
    "application": "Ashok Leyland BOSS ICV Platform & Medium Haulage",
    "description": "Dual-view reinforced front underrun protection bracket engineered to absorb and distribute frontal crash forces, preventing under-riding in vehicular collisions.",
    "material": "High-Tensile Automotive Structural Steel (IS 2062 E350)",
    "process": "CNC Laser profiling, multi-axis press brake forming, heavy fillet MIG welding",
    "finish": "Electrostatic black powder coating over 7-tank zinc phosphating",
    "standard": "AIS-069 / CMVSS Crash Impact Compliance",
    "highlights": [
      "Integrated dual-axis chassis mounting flanges",
      "Bushing-reinforced pivot holes",
      "Salt spray tested > 500 hours"
    ],
    "isFeatured": true
  },
  {
    "id": "fupd-02",
    "name": "Ecomet & Modular Bus Platform (MBP) \u2013 FUPD Bracket",
    "category": "fupd-rupd",
    "categoryName": "FUPD & RUPD Systems",
    "image": "/images/products/fupd-rupd/ecomet-fupd-bracket.png",
    "code": "QTI-PRD-FUPD-02",
    "application": "Ashok Leyland Ecomet Trucks & MBP Bus Chassis",
    "description": "Heavy-gauge front underrun protection bracket with gusseted load-bearing ribs designed for severe duty cycle commercial vehicles.",
    "material": "High-Yield Automotive Cold Rolled Steel",
    "process": "Progressive stamping, precision piercing, automated MIG welding",
    "finish": "Anti-corrosive primer & high-gloss black powder coat",
    "standard": "AIS-069 Compliant Safety Member",
    "highlights": [
      "High-energy absorption geometry",
      "Anti-vibration bolt hole pattern",
      "Factory OEM fitment certified"
    ],
    "isFeatured": true
  },
  {
    "id": "fupd-03",
    "name": "Ecomet \u2013 Front Underrun Protection (FUPD) Main Impact Beam",
    "category": "fupd-rupd",
    "categoryName": "FUPD & RUPD Systems",
    "image": "/images/products/fupd-rupd/ecomet-fupd-beam.png",
    "code": "QTI-PRD-FUPD-03",
    "application": "Ashok Leyland Ecomet Commercial Haulage Fleet",
    "description": "Full-width transverse structural impact beam mounted across the lower front chassis to protect steering linkage, cooling modules, and smaller oncoming vehicles.",
    "material": "Heavy Wall Structural Steel Hollow Section with Formed End Caps",
    "process": "Heavy-tonnage shearing, press brake bending, robot welded mounting pads",
    "finish": "Cathodic electro-coat + black exterior grade powder coat",
    "standard": "AIS-069 & ECE R93 Impact Standards",
    "highlights": [
      "Full chassis width protective coverage",
      "Formed sweepback impact end caps",
      "Robotic seam weld verification"
    ],
    "isFeatured": true
  },
  {
    "id": "fupd-04",
    "name": "Ecomet \u2013 Rear Underrun Protection Device (RUPD) Bracket",
    "category": "fupd-rupd",
    "categoryName": "FUPD & RUPD Systems",
    "image": "/images/products/fupd-rupd/ecomet-rupd-bracket.png",
    "code": "QTI-PRD-RUPD-01",
    "application": "Ashok Leyland Ecomet Rear Overhang Chassis",
    "description": "Heavy vertical gusseted rear underrun bracket connecting the rear chassis overhang to the transverse safety bumper beam.",
    "material": "IS 2062 Grade B Structural Steel Plate",
    "process": "Heavy blanking on 250T press, press-forming, certified structural welding",
    "finish": "7-Tank phosphating base with durable black polyester powder coating",
    "standard": "AIS-070 / ECE R58 Rear Underrun Safety Standard",
    "highlights": [
      "Engineered yield zones for controlled deceleration",
      "Multiple chassis hole pitch options",
      "Corrosion tested"
    ],
    "isFeatured": true
  },
  {
    "id": "fupd-05",
    "name": "Ecomet \u2013 Front Axle Shock Absorber Chassis Bracket",
    "category": "fupd-rupd",
    "categoryName": "FUPD & RUPD Systems",
    "image": "/images/products/fupd-rupd/ecomet-shock-absorber-bracket.png",
    "code": "QTI-PRD-SHK-01",
    "application": "Commercial Vehicle Front Suspension Systems",
    "description": "High-fatigue resistance shock absorber lower attachment bracket designed to endure intense cyclic road dynamic forces and suspension travel.",
    "material": "Micro-Alloyed High Strength Forging & Stamping Grade Steel",
    "process": "Precision die stamping on 200T press, deep hole drilling, fillet weld assembly",
    "finish": "Cathodic electrocoat and durable anti-chip finish",
    "standard": "OEM Dynamic Fatigue Specification",
    "highlights": [
      "High fatigue cyclic life endurance",
      "Precision reamed shock eyelet mounting",
      "Tested for extreme shock loads"
    ],
    "isFeatured": false
  },
  {
    "id": "eats-01",
    "name": "Ashok Leyland Genuine Embossed EATS Heat Shield Cover",
    "category": "eats-covers",
    "categoryName": "EATS Heat Shields",
    "image": "/images/products/eats-covers/ashok-leyland-eats-heat-shield.png",
    "code": "QTI-PRD-EATS-01",
    "application": "Ashok Leyland BS-VI Truck Exhaust After-Treatment Systems (EATS)",
    "description": "Triple-view stamped protective thermal shield featuring the genuine embossed Ashok Leyland manufacturer crest, protecting SCR, DPF, and wiring from exhaust heat.",
    "material": "Deep Drawing Cold Rolled Aluminized Steel / CR4",
    "process": "Deep-draw die forming with custom embossed OEM insignia, slot piercing",
    "finish": "High-temperature thermal protective coating & anti-oxidation passivation",
    "standard": "BS-VI Automotive Thermal & Vibration Standard",
    "highlights": [
      "Embossed authentic Ashok Leyland insignia",
      "Engineered heat-deflection contours",
      "Vibration-damped mounting slots"
    ],
    "isFeatured": true
  },
  {
    "id": "bat-01",
    "name": "Commercial Truck Dual Battery Chassis Framework",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/heavy-duty-battery-carrier-frame.png",
    "code": "QTI-PRD-BAT-01",
    "application": "Heavy Haulage Trucks & Multi-Axle Commercial Vehicles",
    "description": "Multi-tiered rigid welded tubular and channel steel sub-frame engineered to securely suspend heavy dual 12V/24V battery banks from the truck chassis rail.",
    "material": "Square Tubular Section & Formed Structural Channel Steel",
    "process": "Laser tube cutting, fixture-clamped MIG structural welding, 7-tank pre-treatment",
    "finish": "Heavy-duty acid and chemical resistant black powder coat",
    "standard": "Heavy Commercial Vehicle Chassis Mount Norms",
    "highlights": [
      "Multi-point chassis rail bolt-down pads",
      "Acid-resistant coating formulated for battery proximity",
      "High torsional rigidity"
    ],
    "isFeatured": true
  },
  {
    "id": "bat-02",
    "name": "Commercial Vehicle Spare Wheel Winch Carrier Frame",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/spare-wheel-winch-carrier-frame.png",
    "code": "QTI-PRD-SWC-01",
    "application": "Medium & Heavy Commercial Vehicle Chassis",
    "description": "Chassis-mounted spare tire hoisting frame designed with mounting provisions for manual cable winches and heavy commercial wheel rims.",
    "material": "Hot Rolled Structural Steel (IS 2062)",
    "process": "Press brake forming, gang drilling, robotic weldment",
    "finish": "Corrosion-resistant epoxy-polyester powder coating",
    "standard": "Automotive Spare Wheel Carrier AIS Safety Standards",
    "highlights": [
      "Accommodates standard 20\" & 22.5\" radial truck wheels",
      "Reinforced winch plate mount",
      "Zero rattle lock down geometry"
    ],
    "isFeatured": true
  },
  {
    "id": "bat-03",
    "name": "Chassis Spare Wheel Lower Retention Arm",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/commercial-vehicle-spare-wheel-mount.png",
    "code": "QTI-PRD-SWC-02",
    "application": "Commercial Vehicle Under-Chassis Spare Tire Mount",
    "description": "Cantilevered steel bracket designed to cradle and guide the spare wheel during winch raising and lowering operations.",
    "material": "High-Yield Sheet Steel",
    "process": "Hydraulic shearing, CNC forming, anti-corrosion coating",
    "finish": "7-Tank zinc phosphated black powder coat",
    "standard": "OEM Heavy Truck Specification",
    "highlights": [
      "Reinforced side flanges",
      "Engineered load distribution",
      "Impact resistant finish"
    ],
    "isFeatured": false
  },
  {
    "id": "bat-04",
    "name": "Commercial Vehicle Battery Box Retention Cradle",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/battery-box-retention-cradle.png",
    "code": "QTI-PRD-BAT-02",
    "application": "Truck & Bus Battery Housing Enclosures",
    "description": "Pressed steel battery tray cradle with integrated tie-down eyelets for secure battery retention under off-highway vibration conditions.",
    "material": "CR Steel Grade DD",
    "process": "Single-action hydraulic stamping, pierced drainage and ventilation holes",
    "finish": "Anti-acid electrostatic powder finish",
    "standard": "Automotive Electrical Enclosure Standards",
    "highlights": [
      "Electrolyte drainage perforations",
      "Smooth rounded edges to prevent cable chafing",
      "Precision fit cradle"
    ],
    "isFeatured": false
  },
  {
    "id": "bat-05",
    "name": "Chassis Battery Box Heavy Support Arm",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/chassis-battery-box-support-arm.png",
    "code": "QTI-PRD-BAT-03",
    "application": "Medium-Duty Commercial Vehicles",
    "description": "Cantilevered structural chassis bracket designed to support battery box overhang while isolating road vibrations.",
    "material": "Structural Quality Steel",
    "process": "CNC laser cutout, precision press brake bending",
    "finish": "Automotive grade black powder coat",
    "standard": "OEM Chassis Durability Specification",
    "highlights": [
      "High-deflection resistance",
      "Modular hole pattern",
      "Compact packaging profile"
    ],
    "isFeatured": false
  },
  {
    "id": "bat-06",
    "name": "Under-Chassis Longitudinal Battery Carrier Rail",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/under-chassis-battery-carrier-rail.png",
    "code": "QTI-PRD-BAT-04",
    "application": "Multi-Axle Truck Long-Wheelbase Chassis",
    "description": "Longitudinal formed runner beam designed for under-chassis modular battery slide mounting and fast roadside service access.",
    "material": "High-Tensile Cold Formed Channel Steel",
    "process": "Multi-stage press brake bending with uniform flange alignment",
    "finish": "Phosphated and black powder coated",
    "standard": "OEM Standard",
    "highlights": [
      "Longitudinal beam stiffness",
      "Slotted mounting positions",
      "Heavy load rating"
    ],
    "isFeatured": false
  },
  {
    "id": "bat-07",
    "name": "Extended Battery Framework Sub-Assembly",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/extended-battery-framework-assembly.png",
    "code": "QTI-PRD-BAT-05",
    "application": "Long-Haul Commercial Vehicle Electric & Hybrid Systems",
    "description": "Heavy extended battery pack sub-chassis frame engineered for extended battery capacities and auxiliary power units.",
    "material": "Formed Channel & Angle Steel",
    "process": "Robot-guided MIG welding and precision jig assembly",
    "finish": "Corrosion-protective powder coat",
    "standard": "Commercial Vehicle Safety Norms",
    "highlights": [
      "Accommodates high-capacity batteries",
      "Reinforced corner gussets",
      "Jig-verified dimensional tolerances"
    ],
    "isFeatured": false
  },
  {
    "id": "bat-08",
    "name": "Spare Wheel Carrier Lower Cross Support",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/spare-wheel-carrier-cross-support.png",
    "code": "QTI-PRD-SWC-03",
    "application": "Commercial Vehicle Rear Chassis Spare Tire Assembly",
    "description": "Transverse steel support beam linking the spare tire carrier frame to opposite chassis side-members for torsional stability.",
    "material": "Structural Steel Plate",
    "process": "Blanking, precision forming, welded attachment lugs",
    "finish": "Electrostatic powder coated",
    "standard": "AIS Safety Requirements",
    "highlights": [
      "Torsionally stiff tubular/formed section",
      "Dual-chassis connection points",
      "Vibration tested"
    ],
    "isFeatured": false
  },
  {
    "id": "bat-09",
    "name": "Pierced Heavy-Duty Carrier Base Plate",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/pierced-heavy-duty-carrier-base-plate.png",
    "code": "QTI-PRD-BAT-06",
    "application": "Chassis Mounting Systems for Auxiliaries",
    "description": "Formed curved base plate with multiple precision pierced bolt apertures and welded stop lugs for mounting auxiliary truck equipment.",
    "material": "Heavy Gauge Sheet Steel (6mm)",
    "process": "Hydraulic press forming, CNC turret punched holes, perimeter seam welds",
    "finish": "Heavy textured powder coat",
    "standard": "Automotive OEM Quality Standard",
    "highlights": [
      "Integrated reinforced welded stops",
      "Deep curved form for chassis contour matching",
      "Zero-burr punched apertures"
    ],
    "isFeatured": true
  },
  {
    "id": "bat-10",
    "name": "Battery Carrier Locking Assembly & Clamp Frame",
    "category": "battery-structures",
    "categoryName": "Battery & Spare Wheel",
    "image": "/images/products/battery-structures/battery-carrier-locking-assembly.png",
    "code": "QTI-PRD-BAT-07",
    "application": "Truck Battery Security & Clamping Systems",
    "description": "Upper perimeter retention framework designed to clamp battery units firmly into the lower cradle, preventing shift during harsh braking.",
    "material": "Formed Steel Angle & Bar Section",
    "process": "Stamping, jig welding, protective finishing",
    "finish": "Polyester powder coating",
    "standard": "Automotive Safety Standard",
    "highlights": [
      "Quick-release hold-down geometry",
      "Even clamping pressure distribution",
      "Anti-theft padlock provision"
    ],
    "isFeatured": false
  },
  {
    "id": "cm-01",
    "name": "Heavy Commercial Truck Chassis Main Cross Member",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/truck-chassis-main-cross-member.png",
    "code": "QTI-PRD-CM-01",
    "application": "Heavy Commercial Vehicle Main Ladder Frame Chassis",
    "description": "Primary transverse structural chassis cross member featuring heavy welded end mounting brackets for bolting directly between left and right longitudinal frame rails.",
    "material": "High-Strength Micro-Alloyed Automotive Steel (BSK 46 / SAPH 440)",
    "process": "Closed box section forming, certified structural MIG welding of end brackets",
    "finish": "Cathodic electrodeposition (CED) primer with durable topcoat",
    "standard": "AIS Vehicle Frame Rigidity Standards",
    "highlights": [
      "Torsion-resistant closed box construction",
      "Heavy-duty flared end brackets with multi-bolt patterns",
      "Maintains frame squareness under full payload"
    ],
    "isFeatured": true
  },
  {
    "id": "cm-02",
    "name": "Intermediate Chassis Cross Member with Stiffener Ribs",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/intermediate-chassis-cross-member.png",
    "code": "QTI-PRD-CM-02",
    "application": "Medium & Heavy Duty Truck Chassis",
    "description": "High-rigidity intermediate cross member with formed reinforcement ribs designed to support powertrain mounts and fuel tank cross-ties.",
    "material": "High-Tensile Cold Formed Steel",
    "process": "Progressive die forming, robotic weldment",
    "finish": "7-Tank phosphating + industrial black powder coat",
    "standard": "OEM Heavy Vehicle Frame Standard",
    "highlights": [
      "Formed stiffener ribs for reduced weight and high rigidity",
      "Precision hole alignments for chassis integration",
      "Salt spray tested"
    ],
    "isFeatured": true
  },
  {
    "id": "cm-03",
    "name": "Commercial Truck Fuel Tank Saddle Support Bracket",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/fuel-tank-saddle-support-bracket.png",
    "code": "QTI-PRD-FTB-01",
    "application": "Heavy Vehicle 200L - 400L Diesel Fuel Tanks",
    "description": "Curved cradle bracket contoured to match cylindrical fuel tanks, distributing fluid weight across the chassis side web.",
    "material": "Heavy-Gauge Cold Rolled Structural Steel",
    "process": "Hydraulic press contour forming, reinforcement gusset welding",
    "finish": "Corrosion-resistant exterior black powder coat",
    "standard": "AIS-063 Fuel System Mount Standards",
    "highlights": [
      "Precision radius contouring for zero tank pinching",
      "Strap retention anchors",
      "High static and dynamic load capacity"
    ],
    "isFeatured": true
  },
  {
    "id": "cm-04",
    "name": "Vertical Fuel Tank Chassis Strap Mounting Bracket",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/vertical-fuel-tank-strap-mount.png",
    "code": "QTI-PRD-FTB-02",
    "application": "Commercial Vehicle Fuel Tank Retaining Systems",
    "description": "Vertical chassis-mounting upright bracket providing the hinge and tensioner anchor for fuel tank retaining straps.",
    "material": "Automotive Grade High-Yield Steel",
    "process": "Laser blanking, CNC press brake bending",
    "finish": "Black powder coating",
    "standard": "Automotive OEM Specification",
    "highlights": [
      "High tensile strength strap anchor",
      "Chassis web bolt spacing compatibility",
      "Vibration-damping rubber isolator provision"
    ],
    "isFeatured": false
  },
  {
    "id": "cm-05",
    "name": "Diesel Fuel Tank Heavy-Duty Hanger Bracket",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/diesel-fuel-tank-heavy-hanger.png",
    "code": "QTI-PRD-FTB-03",
    "application": "Heavy Haulage Trucks with Dual Fuel Tanks",
    "description": "Heavy cantilevered hanger bracket engineered to support high-capacity aluminium and steel diesel tanks on rough terrain.",
    "material": "IS 2062 Structural Steel Plate (8mm)",
    "process": "Heavy blanking on 350T press, robotic fillet welding of triangulated webs",
    "finish": "Automotive cathodic primer and powder topcoat",
    "standard": "OEM Heavy Haulage Specification",
    "highlights": [
      "Gusset-reinforced web design",
      "High torsional strength",
      "Precision CNC mounting holes"
    ],
    "isFeatured": false
  },
  {
    "id": "cm-06",
    "name": "Chassis Frame Tie-Bar & Transverse Cross Member",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/chassis-frame-tie-bar-cross-member.png",
    "code": "QTI-PRD-CM-03",
    "application": "Multi-Axle Truck Bogie Suspension Support",
    "description": "Tubular and plate welded transverse tie member connecting suspension mounting brackets to prevent chassis frame splay.",
    "material": "Seamless Mechanical Steel Tubing & Heavy End Flanges",
    "process": "CNC tube processing, automated welding, surface finishing",
    "finish": "7-Tank phosphating + black powder coat",
    "standard": "Automotive Suspension Structural Standard",
    "highlights": [
      "Prevents chassis rail spreading under extreme payload",
      "Balanced tubular section",
      "High fatigue limit"
    ],
    "isFeatured": false
  },
  {
    "id": "cm-07",
    "name": "Fuel Tank Retaining Cradle & Strap Guide",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/fuel-tank-retaining-cradle.png",
    "code": "QTI-PRD-FTB-04",
    "application": "Bus & Commercial Vehicle Fuel Delivery Systems",
    "description": "Curved lower cradle bracket fitted with rubber pad locating channels for secure fuel tank seating and zero metal-to-metal rubbing.",
    "material": "Formed High-Yield Sheet Steel",
    "process": "Precision die forming, deburring, powder coating",
    "finish": "Corrosion-protective powder coating",
    "standard": "Automotive Fuel Safety Standard",
    "highlights": [
      "Channeled groove for rubber isolator strip",
      "Smooth radiused edges",
      "Universal mounting slots"
    ],
    "isFeatured": false
  },
  {
    "id": "cm-08",
    "name": "Rear Suspension Cross Member Support Plate",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/rear-suspension-cross-member-plate.png",
    "code": "QTI-PRD-CM-04",
    "application": "Heavy Haulage Rear Tandem Axle Chassis",
    "description": "Heavy structural steel plate assembly providing reinforcing cross-tie directly above rear leaf spring and air suspension hangars.",
    "material": "High-Tensile Steel Plate",
    "process": "High-accuracy laser cutting, CNC bending, multi-pass MIG welding",
    "finish": "Durable anti-corrosive powder coat",
    "standard": "Heavy Vehicle Suspension Norms",
    "highlights": [
      "High-tonnage load capacity",
      "Laser-cut multi-hole matrix",
      "Proven durability in Indian road conditions"
    ],
    "isFeatured": false
  },
  {
    "id": "cm-09",
    "name": "Propeller Shaft Intermediate Support Cross Member",
    "category": "cross-members",
    "categoryName": "Cross Members & Fuel Tank",
    "image": "/images/products/cross-members/propeller-shaft-intermediate-cross-member.png",
    "code": "QTI-PRD-CM-05",
    "application": "Long-Wheelbase Commercial Vehicles Drive Line",
    "description": "Engineered intermediate chassis beam with recessed center drop section providing clearance and mounting for propeller shaft center bearing.",
    "material": "Cold Formed Structural Channel Steel",
    "process": "Press brake deep drop forming, reinforced corner welds",
    "finish": "7-Tank phosphated black powder coating",
    "standard": "Driveline Mounting AIS Standards",
    "highlights": [
      "Drop-center profile for driveline angle alignment",
      "High dynamic torque resistance",
      "Isolated center bearing mount"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-01",
    "name": "Precision CNC Formed Angled Mounting Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/cnc-angled-mounting-bracket.png",
    "code": "QTI-PRD-BRK-01",
    "application": "Commercial Vehicle Chassis Electrical & Fluid Line Mounts",
    "description": "Multi-angle precision sheet steel mounting bracket designed for auxiliary component attachment on chassis frame webs.",
    "material": "High-Yield Cold Rolled Sheet Steel",
    "process": "Laser profiling, CNC multi-axis press brake bending",
    "finish": "Electrostatic black powder coating",
    "standard": "Automotive OEM Quality Standard",
    "highlights": [
      "Accurate bend angles within \u00b10.5\u00b0",
      "Deburred and radiused edges",
      "Corrosion tested finish"
    ],
    "isFeatured": true
  },
  {
    "id": "brk-02",
    "name": "Welded Chassis Structural Bracket Assembly",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/welded-chassis-bracket-assembly.png",
    "code": "QTI-PRD-BRK-02",
    "application": "Heavy Vehicle Frame Component Mounting",
    "description": "Two-piece welded heavy bracket assembly featuring interlocking tabs and full fillet welds for high shear resistance.",
    "material": "IS 2062 Grade Steel",
    "process": "Laser cut interlocks, certified manual and robotic MIG welding",
    "finish": "Phosphated and black powder coated",
    "standard": "OEM Heavy Duty Specification",
    "highlights": [
      "Interlocking weld tabs for foolproof fitup",
      "High shear and peel strength",
      "Consistent quality batch after batch"
    ],
    "isFeatured": true
  },
  {
    "id": "brk-03",
    "name": "Heavy-Gauge 90-Degree L-Bracket with Pierced Apertures",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/heavy-gauge-90deg-l-bracket.png",
    "code": "QTI-PRD-BRK-03",
    "application": "Chassis Corner Stiffening & Modular Sub-Systems",
    "description": "Right-angle structural reinforcement bracket with precision pierced mounting holes, engineered for high bending moment resistance.",
    "material": "Automotive Grade Structural Plate",
    "process": "Progressive tool piercing and 90\u00b0 precision forming on 160T press",
    "finish": "Satin black powder coat",
    "standard": "Automotive Quality Standard",
    "highlights": [
      "Heavy gauge section thickness",
      "Zero distortion on hole geometry",
      "Immediate drop-in assembly"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-04",
    "name": "High-Durability Powder-Coated Steel Chassis Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/powder-coated-steel-chassis-bracket.png",
    "code": "QTI-PRD-BRK-04",
    "application": "Air Brake Valve & Reservoir Tank Mounting",
    "description": "Dual-flange steel bracket specifically designed to support air brake reservoirs and pneumatic valves under chassis vibration.",
    "material": "Cold Rolled Deep Drawing Steel",
    "process": "Progressive stamping, pierced fastener slots, powder coating",
    "finish": "7-Tank phosphating base with UV and salt-resistant powder coat",
    "standard": "Brake System Mounting Norms",
    "highlights": [
      "Slotted holes for rapid line assembly",
      "Resistant to salt spray and road grime",
      "Smooth surface profile"
    ],
    "isFeatured": true
  },
  {
    "id": "brk-05",
    "name": "Heavy-Duty Welded Flange Mounting Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/heavy-duty-welded-flange-bracket.png",
    "code": "QTI-PRD-BRK-05",
    "application": "Structural Chassis Joint Reinforcement",
    "description": "Flanged mounting bracket with welded perimeter backing plate, maximizing bolt clamp area and distributing load evenly.",
    "material": "Structural Steel",
    "process": "Laser cutout, robotic welding, shot blast pre-treatment",
    "finish": "Electrostatic black powder coat",
    "standard": "Automotive OEM Quality Standard",
    "highlights": [
      "Wide flange mounting surface",
      "High pull-out force resistance",
      "Shot blasted for exceptional coating adhesion"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-06",
    "name": "Fork-Type Dual Lug Welded Suspension Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/fork-type-dual-lug-welded-bracket.png",
    "code": "QTI-PRD-BRK-06",
    "application": "Suspension Torque Rod & Stabilizer Linkage",
    "description": "Dual-lug clevis bracket designed to accommodate spherical joints and bushings for commercial vehicle suspension linkages.",
    "material": "High-Yield Plate Steel",
    "process": "Laser blanking, precision jig weldment with reamed pin holes",
    "finish": "Electro-deposited primer & powder coat",
    "standard": "Heavy Vehicle Suspension Norms",
    "highlights": [
      "True parallel clevis lugs",
      "High fatigue and impact strength",
      "Precise pin alignment"
    ],
    "isFeatured": true
  },
  {
    "id": "brk-07",
    "name": "Multi-Point Structural Metal Connector Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/multi-point-metal-connector-bracket.png",
    "code": "QTI-PRD-BRK-07",
    "application": "Chassis Cab-to-Frame Intermediate Mounting",
    "description": "Tri-planar connection bracket tying together the cabin rear mount, chassis cross member, and auxiliary brackets.",
    "material": "Cold Formed Structural Steel",
    "process": "Press brake multi-bend sequence, automated weldment",
    "finish": "Zinc phosphated and powder coated",
    "standard": "Commercial Vehicle Cab Mount Norms",
    "highlights": [
      "Tri-planar mounting capability",
      "Eliminates separate mounting hardware",
      "High rigidity"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-08",
    "name": "Reinforced Welded Chassis Mounting Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/reinforced-welded-chassis-bracket.png",
    "code": "QTI-PRD-BRK-08",
    "application": "Pneumatic Tank & Hydraulic Line Support",
    "description": "Welded bracket engineered with side gussets for high lateral rigidity, resisting cyclic dynamic deflection.",
    "material": "IS 2062 Grade Steel",
    "process": "Progressive stamping, certified fillet welding",
    "finish": "Black powder coating",
    "standard": "Automotive Quality Standard",
    "highlights": [
      "Side gusset bracing",
      "Multi-diameter hole matrix",
      "Low weight, high strength"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-09",
    "name": "Triangular Gusset-Reinforced Structural Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/triangular-gusset-structural-bracket.png",
    "code": "QTI-PRD-BRK-09",
    "application": "Heavy Haulage Frame Outrigger Mounts",
    "description": "Triangular gusseted cantilever bracket used to support chassis outriggers, catwalks, and fuel tank cross-braces.",
    "material": "High-Tensile Structural Steel Plate",
    "process": "Laser profiled gussets, continuous seam welding",
    "finish": "Corrosion-resistant powder coat",
    "standard": "Heavy Vehicle Structural Norms",
    "highlights": [
      "Deep triangular web for maximum bending strength",
      "Continuous seam welding",
      "High payload endurance"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-10",
    "name": "Electrostatic Gloss Black Metal Bracket Mount",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/gloss-black-metal-bracket-mount.png",
    "code": "QTI-PRD-BRK-10",
    "application": "Exterior Chassis Accessories & Light Mounting",
    "description": "High-finish aesthetic bracket combining mechanical durability with glossy UV-resistant powder coating for visible exterior locations.",
    "material": "High-Yield Sheet Steel",
    "process": "Turret punched blanks, press brake forming, automated powder coating",
    "finish": "High-gloss exterior grade black powder coat",
    "standard": "Automotive Exterior Finish Standard",
    "highlights": [
      "High aesthetic gloss surface",
      "UV & weather resistant",
      "Consistent film thickness > 70 microns"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-11",
    "name": "Inspection-Marked Welded Chassis Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/inspection-marked-welded-bracket.png",
    "code": "QTI-PRD-BRK-11",
    "application": "Critical Chassis Suspension & Steering Mounts",
    "description": "Production bracket exhibiting factory QC inspection serialisation markings, verified on CMM and checking gauges.",
    "material": "High-Strength Micro-Alloy Steel",
    "process": "Dedicated stamping tool, robotic weldment, 100% gauge inspection",
    "finish": "7-Tank phosphating & powder coat",
    "standard": "OEM Critical Safety Component Standard",
    "highlights": [
      "100% checking gauge inspection verified",
      "Traceable batch markings",
      "Zero defect quality control"
    ],
    "isFeatured": true
  },
  {
    "id": "brk-12",
    "name": "High-Shear Welded Metal Support Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/high-shear-welded-metal-bracket.png",
    "code": "QTI-PRD-BRK-12",
    "application": "Under-Chassis Structural Tie-Ins",
    "description": "Compact, high-strength welded bracket designed to handle high shear loads between cross members and chassis web.",
    "material": "Structural Steel Plate",
    "process": "CNC laser cutout, heavy MIG weldment",
    "finish": "Protective black powder coating",
    "standard": "Automotive Quality Standard",
    "highlights": [
      "High shear load rating",
      "Tight bolt hole clearances",
      "Durable corrosion finish"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-13",
    "name": "Welded Black Steel Tubular Mounting Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/welded-black-steel-mounting-bracket.png",
    "code": "QTI-PRD-BRK-13",
    "application": "Engine Bay Auxiliary Mounts & Piping Hangers",
    "description": "Hybrid tubular and plate bracket offering lightweight rigidity for fluid piping, wiring harnesses, and auxiliary coolers.",
    "material": "Cold Drawn Steel Tube & Plate",
    "process": "Tube bending, weldment, powder coat",
    "finish": "Black powder coating",
    "standard": "Engine Compartment Standard",
    "highlights": [
      "Vibration-resistant tubular geometry",
      "Anti-snag rounded contours",
      "Tested for high under-hood temperatures"
    ],
    "isFeatured": false
  },
  {
    "id": "brk-14",
    "name": "Multi-Hole Industrial Equipment Flange Bracket",
    "category": "brackets",
    "categoryName": "Mounting Brackets",
    "image": "/images/products/brackets/multi-hole-industrial-flange-bracket.png",
    "code": "QTI-PRD-BRK-14",
    "application": "Versatile Chassis Equipment Mounting",
    "description": "Multi-hole pitch mounting bracket designed for flexible positioning of auxiliary electronics, sensors, and valves.",
    "material": "Structural Sheet Steel",
    "process": "CNC punching, press brake forming, powder coating",
    "finish": "Electrostatic black powder coat",
    "standard": "Industrial Mounting Norms",
    "highlights": [
      "Versatile multi-pitch hole grid",
      "High dimensional accuracy",
      "Corrosion tested"
    ],
    "isFeatured": false
  },
  {
    "id": "cab-01",
    "name": "Commercial Vehicle Stamped Deep-Drawn Cabin Support Bracket",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/stamped-bronze-cabin-support-bracket.png",
    "code": "QTI-PRD-CAB-01",
    "application": "Truck Cabin Lower Floor & Bulkhead Mounting",
    "description": "Deep-drawn stamped steel channel bracket with specialized anti-corrosion surface passivated bronze finish, featuring multi-hole mounting and clearance openings.",
    "material": "Extra Deep Drawing Cold Rolled Steel (EDD / CR4)",
    "process": "Compound die draw and blanking on 250T press, precision piercing",
    "finish": "Zinc passivated bronze anti-corrosion conversion coating",
    "standard": "Commercial Vehicle Cabin Structural Norms",
    "highlights": [
      "Deep-drawn continuous channel form for extreme rigidity",
      "Corrosion passivated finish for underbody longevity",
      "Tested for high cyclic cab vibration"
    ],
    "isFeatured": true
  },
  {
    "id": "cab-02",
    "name": "Cabin Floor Support Transverse Cross Beam",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/cabin-floor-support-cross-beam.png",
    "code": "QTI-PRD-CAB-02",
    "application": "Commercial Vehicle Cabin Sub-Floor Structure",
    "description": "Formed sheet metal beam supporting cabin floor pan and driver seating mounting pedestals, preventing floor flex and drum noise.",
    "material": "High-Formability Sheet Steel",
    "process": "Press brake multi-stage forming, spot weld attachment provisions",
    "finish": "Cathodic electrocoat primer",
    "standard": "Automotive NVH & Cabin Strength Standards",
    "highlights": [
      "Suppresses cabin floor vibration and drumming",
      "High strength-to-weight ratio",
      "Integrated seat riser mounting points"
    ],
    "isFeatured": true
  },
  {
    "id": "cab-03",
    "name": "Front Cabin Tilt Mechanism Lock Bracket",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/front-cabin-tilt-lock-bracket.png",
    "code": "QTI-PRD-CAB-03",
    "application": "Tilt-Cabin Commercial Trucks (Ashok Leyland / Ecomet)",
    "description": "Safety-critical latch bracket securing the forward-tilting commercial vehicle cab in the locked driving position.",
    "material": "High-Tensile Heavy Steel Plate (8mm)",
    "process": "Laser blanking, precision die forming, heat-treated safety pin receivers",
    "finish": "Black powder coating over phosphating",
    "standard": "AIS-029 Truck Cabin Safety & Rollover Compliance",
    "highlights": [
      "Certified safety-critical latch engagement",
      "Precision reamed lock pin receivers",
      "Exceeds pull-test crash requirements"
    ],
    "isFeatured": true
  },
  {
    "id": "cab-04",
    "name": "Cabin Dashboard & Instrument Panel Support Stamping",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/cabin-dashboard-support-stamping.png",
    "code": "QTI-PRD-CAB-04",
    "application": "Commercial Vehicle Cockpit Cross Car Beam Assembly",
    "description": "Stamped sheet metal bracket tying the steering column and instrument cluster securely to the cabin firewall.",
    "material": "Cold Rolled Steel",
    "process": "Progressive stamping, pierced fastener locations",
    "finish": "Electro-deposited protective primer",
    "standard": "Automotive Interior Sub-Structure Standard",
    "highlights": [
      "Zero rattle acoustic damping profile",
      "Accurate instrument cluster locating points",
      "Lightweight formed design"
    ],
    "isFeatured": false
  },
  {
    "id": "cab-05",
    "name": "Upper Cabin A-Pillar Structural Reinforcement",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/upper-cabin-pillar-reinforcement.png",
    "code": "QTI-PRD-CAB-05",
    "application": "Commercial Truck Cabin Body-in-White (BIW)",
    "description": "Internal pillar reinforcement channel engineered to withstand roof crush loads during rollover incidents.",
    "material": "Ultra-High Strength Stamping Steel (UHSS)",
    "process": "High-tonnage progressive press stamping on 500T press",
    "finish": "E-coat compatible protective surface",
    "standard": "ECE R29 / AIS-029 Cabin Crashworthiness Norms",
    "highlights": [
      "ECE R29 roof crush compliance",
      "High energy absorption geometry",
      "Seamless spot weld assembly"
    ],
    "isFeatured": true
  },
  {
    "id": "cab-06",
    "name": "Commercial Truck Steering Column Support Stamping",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/steering-column-support-stamping.png",
    "code": "QTI-PRD-CAB-06",
    "application": "Commercial Vehicle Steering Column Assembly",
    "description": "High-stiffness bracket maintaining steering shaft axial alignment while absorbing steering gear feedback vibration.",
    "material": "Structural Cold Rolled Steel",
    "process": "Precision die forming, deburring, automated finishing",
    "finish": "Black powder coating",
    "standard": "Automotive Steering Mounting Standard",
    "highlights": [
      "Zero play dimensional tolerance",
      "Vibration fatigue tested",
      "Engineered breakaway crush zones"
    ],
    "isFeatured": false
  },
  {
    "id": "cab-07",
    "name": "Commercial Vehicle Foot Pedal Box Mounting Bracket",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/foot-pedal-box-mount-bracket.png",
    "code": "QTI-PRD-CAB-07",
    "application": "Clutch, Brake & Throttle Pedal Assemblies",
    "description": "Rigid mounting base anchoring driver pedal mechanisms to the front cabin firewall, engineered for zero flex under emergency braking.",
    "material": "Heavy Gauge Sheet Steel (4.5mm)",
    "process": "Progressive stamping, reinforced corner embossments",
    "finish": "Corrosion-protective powder coating",
    "standard": "Automotive Brake System Norms",
    "highlights": [
      "Zero deflection under 1500N brake pedal effort",
      "Precision pedal pivot locations",
      "Integrated master cylinder mounting"
    ],
    "isFeatured": false
  },
  {
    "id": "cab-08",
    "name": "Commercial Vehicle Door Hinge Reinforcement Plate",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/door-hinge-reinforcement-plate.png",
    "code": "QTI-PRD-CAB-08",
    "application": "Cabin Door Hinge Mounting Interface",
    "description": "Tapped reinforcement plate welded inside the door pillar to distribute door weight and prevent door sagging over 100,000 duty cycles.",
    "material": "Hot Rolled Pickled & Oiled (HRPO) Steel",
    "process": "Blanking, precision hole punching, automated tapping",
    "finish": "Pre-treatment electrocoat",
    "standard": "Automotive Door Durability Standard",
    "highlights": [
      "Tapped M10/M12 threads with class 6H precision",
      "Eliminates door sag over vehicle lifetime",
      "Weldable primer finish"
    ],
    "isFeatured": false
  },
  {
    "id": "cab-09",
    "name": "Cabin Suspension Air Spring Upper Mount",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/cabin-suspension-air-spring-mount.png",
    "code": "QTI-PRD-CAB-09",
    "application": "Commercial Vehicle 4-Point Air Suspended Cabins",
    "description": "Upper dome bracket providing the seating interface for cabin air springs and hydraulic dampers in comfort-suspended heavy trucks.",
    "material": "Deep Drawing Steel",
    "process": "Compound draw on 400T hydraulic press, flanging, powder coating",
    "finish": "Heavy-duty black powder coat",
    "standard": "Automotive Cabin Comfort & Suspension Standards",
    "highlights": [
      "Formed dome contour for air spring seating",
      "Resists high-frequency road vibrations",
      "Tested for 10 million oscillation cycles"
    ],
    "isFeatured": true
  },
  {
    "id": "cab-10",
    "name": "Lower Cabin Guide & Alignment Flange Bracket",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/lower-cabin-guide-flange-bracket.png",
    "code": "QTI-PRD-CAB-10",
    "application": "Tilt-Cabin Centering Guide Mechanism",
    "description": "Flanged guide bracket centering the cab during lowering and preventing lateral shift relative to chassis frame.",
    "material": "Formed High-Strength Steel",
    "process": "Precision die stamping, CNC bending",
    "finish": "Black powder coating",
    "standard": "Automotive Quality Standard",
    "highlights": [
      "Chamfered entry lead-in for smooth cab lowering",
      "High lateral impact resistance",
      "Wear-resistant coating"
    ],
    "isFeatured": false
  },
  {
    "id": "cab-11",
    "name": "Windshield Base Panel Structural Support Bracket",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/windshield-base-support-bracket.png",
    "code": "QTI-PRD-CAB-11",
    "application": "Cabin Front Scuttle & Wiper Motor Mounting",
    "description": "Stamped support bracket tying the front cowl scuttle panel to the dashboard cross member, providing rigid mounting for windshield wiper linkages.",
    "material": "Cold Rolled Sheet Steel",
    "process": "Multi-stage progressive stamping, slot piercing",
    "finish": "Automotive anti-corrosion primer",
    "standard": "Automotive Visibility & Wiper System Norms",
    "highlights": [
      "Rigid base prevents wiper arm shudder",
      "Formed water run-off channels",
      "Lightweight pressed design"
    ],
    "isFeatured": false
  },
  {
    "id": "cab-12",
    "name": "Heavy Truck Cabin Rear Suspension Mount Bracket",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/heavy-truck-cabin-rear-mount.png",
    "code": "QTI-PRD-CAB-12",
    "application": "Heavy Haulage Truck Rear Cabin Suspension",
    "description": "Heavy structural bracket linking the rear cabin subframe to the chassis vertical shock tower.",
    "material": "Structural Quality Steel Plate (6mm)",
    "process": "Heavy blanking, press brake bending, certified weldment",
    "finish": "7-Tank phosphating + powder coat",
    "standard": "Commercial Vehicle Durability Standard",
    "highlights": [
      "Engineered for severe-duty off-road vibrations",
      "Integrated damper mount",
      "High tensile strength"
    ],
    "isFeatured": false
  },
  {
    "id": "cab-13",
    "name": "Extended Cabin Chassis Interface Stiffener",
    "category": "cabin-parts",
    "categoryName": "Cabin Components",
    "image": "/images/products/cabin-parts/extended-cabin-chassis-interface.png",
    "code": "QTI-PRD-CAB-13",
    "application": "Sleeper Cab Extended Commercial Vehicles",
    "description": "Long-reach reinforcement beam stiffening the extended rear sleeper cabin section against chassis torsional twist.",
    "material": "High-Yield Cold Rolled Steel Channel",
    "process": "CNC press brake forming with multi-hole piercing",
    "finish": "Black powder coating",
    "standard": "Commercial Vehicle Frame & Cab Norms",
    "highlights": [
      "Accommodates sleeper cab length extension",
      "Suppresses chassis torsional transfer into cab",
      "Modular hole pattern"
    ],
    "isFeatured": false
  }
];
