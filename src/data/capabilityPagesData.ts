// Detailed data structure for the 6 dedicated Capability Pages
// Each page has:
// 1. A big Hero Machine with specifications & realistic imagery
// 2. 4 Featured Machines in a 2-column x 2-row container with high details
// 3. Complete list of all machines (without images) from official registry

export interface SpecItem {
  label: string;
  value: string;
}

export interface FeaturedMachine {
  id: string;
  name: string;
  code: string;
  make: string;
  model: string;
  capacity: string;
  tag: string;
  image: string;
  description: string;
  specs: SpecItem[];
  highlights: string[];
}

export interface CapabilityPageData {
  slug: string;
  number: string;
  title: string;
  headline: string;
  tagline: string;
  description: string;
  categoryFilterId: string;
  metaBadge: string;
  categories?: { title: string; subtitle: string; items: string[] }[];
  heroMachine: {
    name: string;
    code: string;
    make: string;
    model: string;
    capacity: string;
    badge: string;
    image: string;
    description: string;
    specs: SpecItem[];
    stats: { label: string; value: string }[];
  };
  featuredMachines: FeaturedMachine[];
}

export const CAPABILITY_PAGES: Record<string, CapabilityPageData> = {
  'laser-cutting': {
    slug: 'laser-cutting',
    number: '01',
    title: 'Laser Cutting & Turret Punching',
    headline: 'High-Power CNC Fiber Laser Cutting & Turret Punching',
    tagline: 'Laser Profiling and Turret Punching for Sheet Metal Blanks',
    description:
      'Operating state-of-the-art 6kW high-power fiber laser cutting centers in Hosur. Qualitech delivers clean edge squareness, intricate geometry cutouts, and rapid prototype turnarounds with zero mechanical tool wear across MS, SS, Aluminum, and Copper. A turret punch machine complements the lasers for punched, perforated and formed sheet metal parts.',
    categoryFilterId: 'laser',
    metaBadge: '6KW High-Speed Fiber Resonator • Hosur Center',
    heroMachine: {
      name: 'BODOR & PENTA 6KW High-Speed CNC Fiber Laser Center',
      code: 'QTI/LC-MC/01 & 02',
      make: 'BODOR / PENTA LASER',
      model: 'FL-6000 Precision Series',
      capacity: '6000W (6kW) Fiber Resonator',
      badge: 'Flagship Laser Profiling Center',
      image: '/images/machinery/hero-laser-6kw.jpg',
      description:
        'Our crown jewel CNC fiber laser cutting system delivers high-velocity cutting with razor-clean edge finish, micron-level positional accuracy, and dual exchange shuttle tables for continuous uninterrupted sheet processing.',
      specs: [
        { label: 'Laser Power Rating', value: '6000 Watts (6kW)' },
        { label: 'Work Table Area', value: '3000 mm × 1500 mm' },
        { label: 'Positioning Accuracy', value: '±0.03 mm' },
        { label: 'Repeatability', value: '±0.02 mm' },
        { label: 'Max Mild Steel', value: 'Up to 25 mm thickness' },
        { label: 'Max Stainless Steel', value: 'Up to 16 mm thickness' },
        { label: 'Assist Gases', value: 'High-Purity Oxygen & Nitrogen' },
        { label: 'Pallet Exchange Time', value: '15 seconds automatic' },
      ],
      stats: [
        { label: 'Max Power', value: '6,000 W' },
        { label: 'Bed Size', value: '3 × 1.5 m' },
        { label: 'Tolerance', value: '±0.03 mm' },
        { label: 'Assist Pressure', value: 'Up to 30 Bar' },
      ],
    },
    featuredMachines: [
      {
        id: 'lc-01',
        name: 'AMADA HG-1003 High-Precision CNC Hydraulic Press Brake',
        code: 'QTI/PB-MC/01',
        make: 'AMADA',
        model: 'HG-1003 Precision 4-Axis',
        capacity: '100-TON / 3000 mm Bed',
        tag: 'Precision Sheet Bending & Folding',
        image: '/images/machinery/amada-press-brake.jpg',
        description:
          'High-accuracy multi-axis CNC hydraulic press brake directly complementing our laser cutting cells for precision folding, complex bracket forming, and close-tolerance chassis panels with automated angle-sensing.',
        specs: [
          { label: 'Bending Capacity', value: '1000 kN (100 Tons)' },
          { label: 'Bending Length', value: '3000 mm stroke length' },
          { label: 'Backgauge Axes', value: '4-Axis CNC Servo Control' },
          { label: 'Repeatability', value: '±0.01 mm backgauge accuracy' },
        ],
        highlights: [
          'Direct companion to laser cutting for finished formed components',
          'Real-time laser bend angle compensation sensor',
          'Precision segmented punches and multi-V die tooling',
        ],
      },
      {
        id: 'lc-02',
        name: 'PENTA 6KW High-Precision CNC Laser Center',
        code: 'QTI/LC-MC/02',
        make: 'PENTA LASER',
        model: 'Swing III 3015 Center',
        capacity: '6KW Fiber Laser Source',
        tag: 'Heavy Plate Cutting',
        image: '/images/laser-cutting-hero.jpg',
        description:
          'Heavy cast-iron gantry design engineered for extreme mechanical rigidity and continuous heavy gauge plate contour profiling with minimal thermal distortion.',
        specs: [
          { label: 'Bed Dimensions', value: '3000 mm × 1500 mm' },
          { label: 'Acceleration', value: '1.5 G Dual Drive' },
          { label: 'Edge Squareness', value: 'DIN EN ISO 9013-1 Class 1' },
          { label: 'Material Range', value: 'MS, SS, Brass, Aluminium' },
        ],
        highlights: [
          'Dual exchange pallet system for zero idle loading time',
          'Optimized nesting software for maximum material yield',
          'Clean taper-free cuts ready for immediate robotic welding',
        ],
      },
      {
        id: 'lc-03',
        name: 'WS-3000i Precision Fiber Laser Welding & Edge Blending Cell',
        code: 'QTI/LW-MC/01',
        make: 'GI.EN-LASER',
        model: 'WS-3000i CNC System',
        capacity: '1000W Fiber Beam Source',
        tag: 'Micro-Joint Laser Profiling',
        image: '/images/machinery/laser-welder-mc.jpg',
        description:
          'Precision laser joining and fine edge finishing station complementing our laser cutting fleet for sealed enclosures, medical trays, and thin gauge sheet assemblies.',
        specs: [
          { label: 'Beam Delivery', value: 'QBH Optical Fiber Cable' },
          { label: 'Wobble Head Width', value: '0.2 mm – 5.0 mm adjustable' },
          { label: 'Wire Feed System', value: 'Dual-drive 0.8 / 1.0 / 1.2 mm' },
          { label: 'Thermal Distortion', value: 'Near-zero heat affected zone' },
        ],
        highlights: [
          'Aesthetic zero-grind laser weld seams',
          'High penetration on stainless steel and aluminum',
          'Integrated helium/argon shielding gas delivery',
        ],
      },
      {
        id: 'lc-04',
        name: 'SURYA 30KW Industrial Rotary Screw Compressor Station',
        code: 'QTI/AC-MC/03',
        make: 'SURYA COMPRESSORS',
        model: 'SC-30 Screw Series',
        capacity: '30 KW Continuous Duty / 16 Bar',
        tag: 'High-Pressure Assist Gas',
        image: '/images/Infrastructure & Machinery Details/compressor/125 KVA - Diesel Genset.png',
        description:
          'Dedicated industrial high-pressure refrigerated air compressor and filtration line supplying ultra-dry, oil-free 16-bar assist air directly to the laser cutting heads.',
        specs: [
          { label: 'Operating Pressure', value: '16 Bar High-Pressure Output' },
          { label: 'Flow Rate', value: '3.8 m³/min' },
          { label: 'Filtration Class', value: 'ISO 8573-1 Class 1.2.1' },
          { label: 'Dew Point', value: '+3°C Refrigerated Dryer' },
        ],
        highlights: [
          'Oil-free, dry air stream prevents lens contamination',
          'Cost-effective high-pressure clean edge air cutting',
          'Automated pressure regulation for thick plate piercing',
        ],
      },
      {
        id: 'lc-05',
        name: 'TRUMPF TruPunch 1000 CNC Turret Punching Center',
        code: 'QTI/TP-MC/01',
        make: 'TRUMPF',
        model: 'TruPunch 1000 Series',
        capacity: 'High-Speed CNC Sheet Perforation & Forming',
        tag: 'CNC Turret Punching',
        image: '/images/machinery/trumpf-trupunch-1000.png',
        description:
          'High-speed CNC turret punch press for precision sheet metal punching, perforating, louvers, and embossments with automated tool rotation and multi-tool capability.',
        specs: [
          { label: 'Punching Force', value: '165 kN (16.5 Tons)' },
          { label: 'Max Sheet Thickness', value: '6.4 mm' },
          { label: 'Stroke Rate', value: '600 hits/min' },
          { label: 'Tool Stations', value: '18 Stations Multi-Tool' },
        ],
        highlights: [
          'High-precision sheet metal perforation and forming',
          'Fast tooling changeovers with rotation in all axes',
          'Zero thermal distortion compared to thermal cutting',
        ],
      },
      {
        id: 'lc-06',
        name: 'BODOR & PENTA High-Speed CNC Fiber Laser Profiling Center',
        code: 'QTI/LC-MC/01',
        make: 'BODOR / PENTA',
        model: 'FL-6000 Precision Series',
        capacity: '6000W Fiber Resonator',
        tag: 'CNC Fiber Laser Center',
        image: '/images/machinery/fiber-laser-cutting-center.png',
        description:
          'State-of-the-art enclosed fiber laser cutting center with dual shuttle exchange tables, delivering clean square edges across MS, SS, and Aluminum with zero mechanical tool wear.',
        specs: [
          { label: 'Laser Source', value: '6kW Fiber Resonator' },
          { label: 'Working Area', value: '3000 mm × 1500 mm' },
          { label: 'Repeatability', value: '±0.02 mm' },
          { label: 'Max Thickness', value: '25 mm MS / 16 mm SS' },
        ],
        highlights: [
          'Automatic dual shuttle table exchange',
          'Clean square edge cutting with zero burrs',
          'High-speed contouring for rapid production turnaround',
        ],
      },
      {
        id: 'lc-07',
        name: 'AMADA 150-Ton Precision CNC Hydraulic Press Brake',
        code: 'QTI/PB-MC/02',
        make: 'AMADA',
        model: '150-TON / 12500 mm Bed',
        capacity: '150-TON / 13 mm Thickness',
        tag: 'Heavy Bending & Folding',
        image: '/images/machinery/amada-press-brake-150t.png',
        description:
          'Heavy CNC press brake for precision folding of extra-long sheet profiles, chassis brackets, and structural channels directly complementing laser cutting blanks.',
        specs: [
          { label: 'Capacity', value: '150-TON Bending Force' },
          { label: 'Bed Length', value: '12,500 mm Max Bed' },
          { label: 'Max Thickness', value: '13 mm Structural Plate' },
          { label: 'Control', value: 'Multi-Axis CNC Servo Control' },
        ],
        highlights: [
          'Precision bend angles for long structural chassis members',
          'Multi-V die tooling options',
          'Consistent angle repeatability along entire bend line',
        ],
      },
      {
        id: 'lc-08',
        name: 'AMADA 350-Ton Heavy CNC Press Brake',
        code: 'QTI/PB-MC/04',
        make: 'AMADA / WELDOR',
        model: '350-TON / 4000 mm Bed',
        capacity: '350-TON / 13 mm Thickness',
        tag: 'Heavy Chassis Bending',
        image: '/images/machinery/amada-press-brake-350t.png',
        description:
          'Massive 350-ton heavy hydraulic press brake designed for thick structural plate bending, commercial vehicle underrun beams, and heavy chassis cross members.',
        specs: [
          { label: 'Tonnage Rating', value: '350-TON Force' },
          { label: 'Bending Bed', value: '4000 mm Length' },
          { label: 'Max Thickness', value: '13 mm High-Strength Steel' },
          { label: 'Repeatability', value: '±0.02 mm' },
        ],
        highlights: [
          'Forms heavy commercial vehicle cross members and beams',
          'High bending tonnage without frame deflection',
          'Dedicated tooling for commercial automotive profiles',
        ],
      },
    ],
  },

  'tool-making': {
    slug: 'tool-making',
    number: '02',
    title: 'Tool Making & Tooling',
    headline: 'In-House Tool Design, Progressive Dies, Jigs & Fixtures',
    tagline: 'Engineering In-House Tooling for Reliable, Repeatable Manufacturing',
    description:
      'Full in-house toolroom equipped with Makino CNC VMCs, Okuma & Howa precision jig borers, and Rathode surface grinders. We design and build custom progressive dies, forming tools, welding fixtures, and inspection checking gauges to support OEM production runs.',
    categoryFilterId: 'tool-room',
    metaBadge: 'Makino VMC & Jig Boring • In-House Toolroom',
    heroMachine: {
      name: 'MAKINO Precision High-Speed CNC VMC Toolroom Center',
      code: 'QTI/VMC-MC/01',
      make: 'MAKINO PRECISION',
      model: 'DMU 50 High-Speed 3rd Gen',
      capacity: '12,000 RPM / BT40 Spindle',
      badge: 'Flagship Die & Mold Machining',
      image: '/images/machinery/vmc-machining-center.jpg',
      description:
        'Advanced vertical machining center dedicated to tool & die fabrication. Features ultra-rigid cast base, thermal compensation, and sub-micron positioning for crafting hardened stamping dies and complex fixture blocks.',
      specs: [
        { label: 'Spindle Speed', value: '12,000 RPM High-Torque' },
        { label: 'Spindle Taper', value: 'BT40 Big-Plus Dual Contact' },
        { label: 'Travel X/Y/Z', value: '650 / 520 / 475 mm' },
        { label: 'Positioning Accuracy', value: '±0.002 mm (2 microns)' },
        { label: 'Tool Changer', value: '30-Tool Automatic Carousel' },
        { label: 'Max Workpiece Weight', value: '500 kg' },
        { label: 'Controller', value: 'Makino Professional 6 CNC' },
        { label: 'Coolant', value: 'High-Pressure Through-Spindle' },
      ],
      stats: [
        { label: 'Spindle', value: '12,000 RPM' },
        { label: 'Accuracy', value: '±0.002 mm' },
        { label: 'Tool Capacity', value: '30 Pots' },
        { label: 'Die Hardness', value: 'Up to 62 HRC' },
      ],
    },
    featuredMachines: [
      {
        id: 'tm-01',
        name: 'AICHI MITSUBISHI HL-300 High-Precision Toolroom Lathe',
        code: 'QTI/L-MC-08',
        make: 'AICHI MITSUBISHI',
        model: 'HL-300 Precision Series',
        capacity: '1800 RPM / Ø360 mm Swing',
        tag: 'Precision Cylindrical Tooling',
        image: '/images/machinery/aichi-lathe.jpg',
        description:
          'Japanese high-precision toolroom lathe designed for crafting hardened guide pillars, die bushings, punch shanks, and precision cylindrical fixture locators with 2-axis digital readout.',
        specs: [
          { label: 'Swing Over Bed', value: 'Ø 360 mm' },
          { label: 'Distance Between Centers', value: '750 mm' },
          { label: 'Spindle Speeds', value: '12 steps (45 – 1800 RPM)' },
          { label: 'Digital Readout', value: '2-Axis High-Resolution DRO' },
        ],
        highlights: [
          'Hardened and ground induction bed ways',
          'Sub-micron roundness and surface micro-finish',
          'Quick-change toolpost for multi-operation die turning',
        ],
      },
      {
        id: 'tm-02',
        name: 'OKUMA & HOWA Precision Jig Boring Machine',
        code: 'QTI/JB-MC/01',
        make: 'OKUMA & HOWA',
        model: 'J-4500 High Precision',
        capacity: 'Micro-Boring & Coordinate Alignment',
        tag: 'Sub-Micron Hole Placement',
        image: '/images/machinery/jig-boring-mc.jpg',
        description:
          'Heavyweight precision jig boring machine utilized for dowel pin holes, guide pillar alignment, and die shoe reference positioning where micron accuracy is non-negotiable.',
        specs: [
          { label: 'Boring Diameter', value: 'Ø 2 mm to Ø 250 mm' },
          { label: 'Table Size', value: '1000 mm × 600 mm' },
          { label: 'Pitch Accuracy', value: '±0.0015 mm per 300 mm' },
          { label: 'Spindle Travel', value: '250 mm fine feed quill' },
        ],
        highlights: [
          'Guarantees perfect die punch-to-die plate alignment',
          'Temperature-stabilized spindle headstock',
          'Essential for high-speed multi-stage progressive dies',
        ],
      },
      {
        id: 'tm-03',
        name: 'RATHODE ENGINEERING Precision Hydraulic Surface Grinder',
        code: 'QTI/SG-MC/01',
        make: 'RATHODE ENGINEERING',
        model: 'HPSG-600 Micro-Feed',
        capacity: '600 mm × 300 mm Grinding Area',
        tag: 'Mirror Die Finishing',
        image: '/images/machinery/surface-grinder-mc.jpg',
        description:
          'Precision surface grinder with micro-step downfeed and high-grip electro-permanent magnetic chuck for grinding die plates, stripper pads, and forming blocks flat and parallel.',
        specs: [
          { label: 'Grinding Table Area', value: '600 mm × 300 mm' },
          { label: 'Downfeed Resolution', value: '0.001 mm (1 micron)' },
          { label: 'Parallelism', value: '0.003 mm across full table' },
          { label: 'Spindle Runout', value: '< 0.001 mm' },
        ],
        highlights: [
          'High surface parallelism for press tool alignment',
          'Coolant paper band filter for scratch-free mirror finish',
          'Equipped with digital readout (DRO) on all axes',
        ],
      },
      {
        id: 'tm-04',
        name: 'OKUMA & HOWA Precision Vertical Milling Machine',
        code: 'QTI/ML-MC/01',
        make: 'OKUMA & HOWA',
        model: 'FM-2V Heavy Duty',
        capacity: '1800 RPM Universal Spindle',
        tag: 'Heavy Toolroom Milling',
        image: '/images/tooling-hero.jpg',
        description:
          'Rigid vertical milling machine for heavy roughing of bolster plates, clamp blocks, jig bases, and custom fabricated assembly frames.',
        specs: [
          { label: 'Table Dimensions', value: '1370 mm × 300 mm' },
          { label: 'Spindle Speeds', value: '16 steps (65 – 1800 RPM)' },
          { label: 'Spindle Taper', value: 'NT50 Heavy Taper' },
          { label: 'Drive Motor', value: '5.5 kW High-Torque' },
        ],
        highlights: [
          'Handles large steel block roughing before CNC finishing',
          'Equipped with high-precision 3-axis digital readout',
          'Rigid dovetail and box ways for vibration-free cutting',
        ],
      },
      {
        id: 'tm-05',
        name: 'Jig Boring M1TR Precision Toolroom Milling & Boring Unit',
        code: 'QTI/JB-MC/02',
        make: 'M1TR / TAIWAN',
        model: 'M1TR High Precision Turret Unit',
        capacity: 'Micro-Coordinate Jig Boring',
        tag: 'Toolroom Coordinate Boring',
        image: '/images/machinery/jig-boring-m1tr.png',
        description:
          'High-precision coordinate boring and universal turret milling machine utilized for machining dowel pin locations, die shoe guide pillar bores, and close-tolerance fixture holes.',
        specs: [
          { label: 'Spindle Taper', value: 'R8 / ISO 30' },
          { label: 'Positioning', value: '3-Axis Digital Readout (DRO)' },
          { label: 'Accuracy', value: 'Sub-10 Micron Coordinate Boring' },
          { label: 'Table Size', value: 'Heavy Ground Toolroom Table' },
        ],
        highlights: [
          '3-axis high-resolution optical scale DRO',
          'Universal swiveling milling head for angular machining',
          'Dedicated to stamping die alignment and jig assembly',
        ],
      },
      {
        id: 'tm-06',
        name: 'Heavy Precision Horizontal Surface Grinding Machine',
        code: 'QTI/SG-MC/02',
        make: 'RATHODE / PRECISION',
        model: 'Heavy Hydraulic Surface Series',
        capacity: 'High-Flatness Tool Steel Grinding',
        tag: 'Die Plate Surface Finishing',
        image: '/images/machinery/surface-grinding.png',
        description:
          'Heavy hydraulic surface grinder utilized to achieve mirror flatness and parallel tolerances on hardened tool steel die plates, stripper plates, and punch holders.',
        specs: [
          { label: 'Magnetic Chuck', value: 'Heavy Electromagnetic Chuck' },
          { label: 'Flatness Tolerance', value: '±0.003 mm across full traverse' },
          { label: 'Coolant', value: 'Continuous Flood Coolant & Magnetic Separator' },
          { label: 'Spindle', value: 'Ultra-Precision Cartridge Spindle' },
        ],
        highlights: [
          'Ensures parallel die shut height across stamping tools',
          'Mirrored ground surface finish for reduced punch friction',
          'Critical for high-life progressive stamping tooling',
        ],
      },
      {
        id: 'tm-07',
        name: 'Vertical Milling Machine No. 3 Multi-Axis Heavy Tool Unit',
        code: 'QTI/VM-MC/02',
        make: 'VERTICAL MILLING',
        model: 'No. 3 Heavy Toolroom Series',
        capacity: 'Heavy Block Squaring & Roughing',
        tag: 'Die Bolster Machining',
        image: '/images/machinery/vertical-milling-no3.png',
        description:
          'Heavy-duty vertical milling machine designed for roughing out large tool steel die blocks, machining bolster plate clamping slots, and manufacturing heavy welding fixture bases.',
        specs: [
          { label: 'Spindle Motor', value: 'High-Torque Geared Drive' },
          { label: 'Table Traverse', value: 'Heavy Long Longitudinal Travel' },
          { label: 'Rigidity', value: 'Heavy Meehanite Cast Column' },
          { label: 'Tooling', value: 'Heavy Shell Mills & Face Cutters' },
        ],
        highlights: [
          'High metal removal rates on hardened die blocks',
          'Heavy cast frame absorbs heavy cutting vibrations',
          'Machines die bases up to 1000mm length',
        ],
      },
      {
        id: 'tm-08',
        name: 'EIFCO Multi-Spindle Heavy Gang Drilling Station',
        code: 'QTI/DR-MC/01',
        make: 'EIFCO',
        model: 'Multi-Spindle Gang Series',
        capacity: 'Simultaneous Multi-Hole Drilling',
        tag: 'Gang Drilling & Tapping',
        image: '/images/machinery/gang-drilling.png',
        description:
          'Industrial multi-spindle gang drilling line allowing sequential or simultaneous drilling, counter-boring, reaming, and tapping across tooling plates and batch components.',
        specs: [
          { label: 'Spindle Count', value: 'Multi-Station In-Line Heads' },
          { label: 'Drilling Capacity', value: 'Up to 32 mm in MS' },
          { label: 'Speeds', value: 'Step-Pulley & Geared Speeds' },
          { label: 'Table', value: 'Continuous T-Slotted Shared Table' },
        ],
        highlights: [
          'Eliminates tool changing for multi-stage hole processing',
          'Consecutive drilling, reaming, and tapping on one fixture',
          'High throughput for commercial vehicle bracket holes',
        ],
      },
    ],
  },

  'press-stamping': {
    slug: 'press-stamping',
    number: '03',
    title: 'Press & Stamping',
    headline: 'High-Tonnage Press, Stamping, Bending & Shearing',
    tagline: 'Pneumatic & Hydraulic Presses from 35-Ton to 500-Ton Capacity',
    description:
      '46 pneumatic and hydraulic presses, press brakes, hydraulic shearing and stretching machines, and automated straightener-feeders operational in our Hosur press shop. We handle high-volume progressive stamping, deep drawing, and structural blanking for automotive and industrial OEMs.',
    categoryFilterId: 'press-shop',
    metaBadge: '46 Production Presses • Up to 500-Ton Capacity',
    heroMachine: {
      name: 'SEYI & KOMATSU 160-TON Heavy Pneumatic Power Press',
      code: 'QTI/P-MC/14',
      make: 'SEYI / KOMATSU / AIDA',
      model: 'SN1-160 High Precision',
      capacity: '160-TON Stamping Force',
      badge: 'Flagship Press Stamping Center',
      image: '/images/machinery/press-160ton.jpg',
      description:
        'Heavy-duty straight-side pneumatic power press built for high-tonnage precision blanking, progressive stamping, and heavy gauge automotive brackets. Fitted with optical safety light curtains and hydraulic overload protection.',
      specs: [
        { label: 'Rated Capacity', value: '1600 kN (160 Metric Tons)' },
        { label: 'Stroke Length', value: '200 mm' },
        { label: 'Continuous Speed', value: '35 – 65 Strokes/Minute' },
        { label: 'Die Height (Shut Height)', value: '380 mm' },
        { label: 'Slide Adjustment', value: '100 mm motorized' },
        { label: 'Bolster Plate Area', value: '1250 mm × 760 mm' },
        { label: 'Safety System', value: 'Dual Optical Light Curtains & Two-Hand Interlock' },
        { label: 'Overload Protection', value: 'Instant Hydraulic Relieving System' },
      ],
      stats: [
        { label: 'Tonnage', value: '160 Tons' },
        { label: 'Stroke', value: '200 mm' },
        { label: 'Speed', value: '65 SPM' },
        { label: 'Bolster', value: '1.25 × 0.76 m' },
      ],
    },
    featuredMachines: [
      {
        id: 'hm-01',
        name: 'CHIN FONG 110-TON Heavy Stamping Power Press',
        code: 'QTI/P-MC/16',
        make: 'CHIN FONG',
        model: 'OCP-110 Precision Series',
        capacity: '110-TON Stamping Force',
        tag: 'Heavy Blanking & Piercing',
        image: '/images/machinery/hydraulic-press-110t.jpg',
        description:
          'High-precision straight-side pneumatic press offering balanced 110-ton blanking force, hydraulic overload protection, and optical safety interlocks for automotive bracket stampings.',
        specs: [
          { label: 'Nominal Capacity', value: '1100 kN (110 Tons)' },
          { label: 'Stroke Length', value: '180 mm' },
          { label: 'Continuous Speed', value: '45 – 80 SPM' },
          { label: 'Bolster Area', value: '1000 × 650 mm' },
        ],
        highlights: [
          'Rigid one-piece cast frame with minimal angular deflection',
          'Integrated optical safety curtains and two-hand control',
          'High-durability wet clutch and brake mechanism',
        ],
      },
      {
        id: 'hm-02',
        name: 'AIDA 150-TON Precision Stamping Power Press',
        code: 'QTI/P-MC/12',
        make: 'AIDA ENGINEERING',
        model: 'NC1-150 Precision Series',
        capacity: '150-TON Tonnage',
        tag: 'High-Speed Forming',
        image: '/images/hydraulic-hero.jpeg',
        description:
          'Japanese Aida precision press offering exceptional thermal stability and pinpoint bottom-dead-center accuracy for critical automotive and electrical stampings.',
        specs: [
          { label: 'Nominal Tonnage', value: '150 Metric Tons' },
          { label: 'Speed Range', value: '40 – 75 SPM variable' },
          { label: 'Slide Area', value: '700 × 550 mm' },
          { label: 'Shut Height', value: '350 mm' },
        ],
        highlights: [
          'Aida high-torque wet clutch mechanism',
          'Consistent part dimensions over million-cycle production',
          'Hydraulic overload relief protects expensive multi-stage dies',
        ],
      },
      {
        id: 'hm-03',
        name: 'SUZHOU YUEHAI 630KN Hydraulic Stretching Machine',
        code: 'QTI/HS-MC/02',
        make: 'SUZHOU YUEHAI MACHINERY',
        model: 'YHA-630KN Series',
        capacity: '630 KN Force (63 Tons)',
        tag: 'Hydraulic Stretching & Deep Draw',
        image: '/images/hydraulic-hero.jpg',
        description:
          'Specialized deep-draw hydraulic stretching press with programmable blank holder cushion pressure for deep cupping and wrinkle-free sheet stretch forming.',
        specs: [
          { label: 'Main Ram Force', value: '630 kN' },
          { label: 'Cushion Force', value: '250 kN controllable' },
          { label: 'Max Ram Stroke', value: '500 mm' },
          { label: 'Working Table', value: '800 × 800 mm' },
        ],
        highlights: [
          'Proportional valve control for smooth pressure ramp-up',
          'Prevents thinning and tearing on complex drawn geometries',
          'Ideal for oil pans, motor covers, and cylindrical canisters',
        ],
      },
      {
        id: 'hm-04',
        name: 'ORII High-Speed Coil Straightener & Servo Feeder',
        code: 'QTI/SF-MC/01',
        make: 'ORII & MEC',
        model: 'LCC-03 Series',
        capacity: '3.0 mm Max Strip Thickness',
        tag: 'Automated Coil Feeding',
        image: '/images/machinery/press-160ton.jpg',
        description:
          'Automated coil unwinding, leveling, and CNC servo roll feeding system integrated directly with our 110T-160T presses for continuous lights-out stamping.',
        specs: [
          { label: 'Max Strip Width', value: '300 mm' },
          { label: 'Strip Thickness Range', value: '0.5 mm to 3.2 mm' },
          { label: 'Feed Pitch Accuracy', value: '±0.05 mm' },
          { label: 'Straightening Rolls', value: '7 precision ground rolls' },
        ],
        highlights: [
          'Eliminates coil curl and residual stress before stamping',
          'High-speed digital servo pitch synchronization',
          'Minimizes operator manual loading hazards',
        ],
      },
      {
        id: 'ps-05',
        name: 'ISGEC 500-TON Heavy Pneumatic Power Stamping Press',
        code: 'QTI/P-MC/20',
        make: 'MAX-ISGEC',
        model: '500-TON Heavy Series',
        capacity: '500-TON Punching Force',
        tag: 'Flagship Heavy Stamping',
        image: '/images/machinery/isgec-500t-pneumatic-press.png',
        description:
          'Qualitech’s highest capacity 500-ton pneumatic power press designed for heavy blanking, deep forming, and progressive die stamping of commercial vehicle structural parts.',
        specs: [
          { label: 'Tonnage Rating', value: '500-TON Capacity' },
          { label: 'Bed Dimensions', value: 'Large Heavy Die Bed' },
          { label: 'Safety', value: 'Dual Optical Light Curtains & Two-Hand Control' },
          { label: 'Operation', value: 'Pneumatic Clutch & Brake' },
        ],
        highlights: [
          '500 tons of instantaneous progressive forming force',
          'Engineered for heavy chassis brackets and underrun components',
          'Precision bolster bed for progressive multi-stage dies',
        ],
      },
      {
        id: 'ps-06',
        name: 'MAX-ISGEC 400-TON Deep Drawing Hydraulic Press',
        code: 'QTI/HP-MC/01',
        make: 'MAX-ISGEC',
        model: '400-TON Precision Series',
        capacity: '400-TON Hydraulic Force',
        tag: 'Deep Drawing & Forming',
        image: '/images/machinery/hydraulic-press-400t.png',
        description:
          'Dual-view heavy 400-ton hydraulic press equipped with hydraulic die cushion, adjustable blank holding pressure, and programmable speed for wrinkle-free deep draw parts.',
        specs: [
          { label: 'Total Pressing Force', value: '400-TON Hydraulic' },
          { label: 'Die Cushion', value: 'Integrated Hydraulic Cushion' },
          { label: 'Stroke Length', value: 'Deep Draw Adjustable Stroke' },
          { label: 'Application', value: 'Deep Drawn Trays, Panels, Covers' },
        ],
        highlights: [
          'Programmable blank holder pressure prevents sheet wrinkling',
          'Consistent tonnage throughout entire draw depth',
          'Ideal for cabin panels, EATS covers, and battery trays',
        ],
      },
      {
        id: 'ps-07',
        name: 'KOMATSU 200-TON Precision Pneumatic Stamping Press',
        code: 'QTI/P-MC/16',
        make: 'KOMATSU',
        model: 'OBS-200 Precision Series',
        capacity: '200-TON Capacity',
        tag: 'Progressive Stamping Press',
        image: '/images/machinery/komatsu-200t-press.png',
        description:
          'Heavy Japanese Komatsu 200-ton power press built for high-speed continuous progressive stamping with micro-inch accuracy and minimal bolster deflection.',
        specs: [
          { label: 'Punching Capacity', value: '200-TON' },
          { label: 'Stroke Speed', value: 'High SPM Progressive' },
          { label: 'Bolster Rigidity', value: 'Heavy Cast Frame' },
          { label: 'Control', value: 'Microprocessor Clutch & Safety' },
        ],
        highlights: [
          'Proven Komatsu Japanese engineering reliability',
          'High repeatability across multi-thousand unit production runs',
          'Tight clearance blanking and precision piercing',
        ],
      },
      {
        id: 'ps-08',
        name: 'KOMATSU 110-TON Precision Pneumatic Press',
        code: 'QTI/P-MC/15',
        make: 'KOMATSU',
        model: 'OBS-110 Precision Series',
        capacity: '110-TON Capacity',
        tag: 'Medium Gauge Stamping',
        image: '/images/machinery/komatsu-110t-press.png',
        description:
          'Precision 110-ton power press delivering high-efficiency blanking, forming, and piercing for automotive brackets, cabin hinges, and chassis mounting plates.',
        specs: [
          { label: 'Capacity', value: '110-TON Force' },
          { label: 'Frame Design', value: 'High-Rigidity C-Frame' },
          { label: 'Overload Protection', value: 'Hydraulic Overload Protector' },
          { label: 'Speed', value: 'Continuous Single & Progressive Stroke' },
        ],
        highlights: [
          'Hydraulic overload protection system',
          'Versatile die shut height adjustment',
          'Fast setup for automotive batch manufacturing',
        ],
      },
      {
        id: 'ps-09',
        name: 'KOMATSU 60-TON High-Speed Stamping Press',
        code: 'QTI/P-MC/06',
        make: 'KOMATSU',
        model: 'OBS-60 Series',
        capacity: '60-TON Capacity',
        tag: 'High-Speed Precision Blanking',
        image: '/images/machinery/komatsu-60t-press.png',
        description:
          'High-speed 60-ton stamping press utilized for high-volume blanking of washers, clips, small brackets, and pierced components with continuous coil feeding.',
        specs: [
          { label: 'Capacity', value: '60-TON' },
          { label: 'Cycle Speed', value: 'High Strokes Per Minute' },
          { label: 'Automation', value: 'Coil Feeder Compatible' },
          { label: 'Safety', value: 'Optoelectronic Light Curtain' },
        ],
        highlights: [
          'Rapid cycle times for high-volume components',
          'Compact footprint with high die accessibility',
          'Integrated coil feed and scrap cutter compatibility',
        ],
      },
    ],
  },

  'welding': {
    slug: 'welding',
    number: '04',
    title: 'Welding & Robotic Assembly',
    headline: '6-Axis Robotic Welding Automation, Projection & Spot Welding',
    tagline: 'High-Integrity Welds Built for Structural Rigidity and Zero Defects',
    description:
      '23 welding stations comprising Yaskawa 6-axis robotic welding cells, 400A digital pulse MIG stations, Acrtech projection welders, Nash spot welders, and precision laser welders in our Hosur plant. Serving critical automotive subassemblies and heavy structural frames.',
    categoryFilterId: 'welding',
    metaBadge: 'Yaskawa 6-Axis Robotics • 23 Welding Stations',
    heroMachine: {
      name: 'YASKAWA 6-Axis Robotic Welding Automation Cell',
      code: 'QTI/RW-MC/01 & 02',
      make: 'YASKAWA MOTOMAN',
      model: 'AR1440 Heavy Robot Arm',
      capacity: '350 - 400 AMP Pulse MIG/MAG',
      badge: 'Flagship Robotic Welding Automation',
      image: '/images/machinery/robotic-welding-cell.jpg',
      description:
        'Industrial 6-axis articulated robot cell fitted with integrated dual-axis welding positioner, collision-sensing torch, and Megmeet digital inverter power source for continuous spatter-free structural seams.',
      specs: [
        { label: 'Degrees of Freedom', value: '6-Axis Articulated Robot Arm' },
        { label: 'Reach Radius', value: '1440 mm horizontal reach' },
        { label: 'Payload Capacity', value: '12 kg at wrist' },
        { label: 'Repeatability', value: '±0.02 mm' },
        { label: 'Welding Power Source', value: 'Megmeet Artsen Plus 400A' },
        { label: 'Positioner Table', value: 'Dual Station 500kg Turntable' },
        { label: 'Welding Process', value: 'Pulsed MIG/MAG & Low Spatter' },
        { label: 'Safety Enclosure', value: 'Interlocked Light Curtains & Arc Shields' },
      ],
      stats: [
        { label: 'Axes', value: '6-Axis' },
        { label: 'Welding Current', value: '400 A' },
        { label: 'Repeatability', value: '±0.02 mm' },
        { label: 'Duty Cycle', value: '100% at 350A' },
      ],
    },
    featuredMachines: [
      {
        id: 'wd-01',
        name: 'MEGMEET Artsen Plus 400A Digital Pulse MIG Station',
        code: 'QTI/W-MC/01',
        make: 'MEGMEET WELDING',
        model: 'Artsen Plus 400A High-Speed',
        capacity: '400A High Duty Cycle',
        tag: 'Digital Inverter Pulse MIG',
        image: '/images/machinery/megmeet-welder.jpg',
        description:
          'Digital inverter synergic pulse MIG/MAG welding station with integrated 4-roll wire feeder and water cooling unit for spatter-free structural steel seams on chassis brackets.',
        specs: [
          { label: 'Welding Current', value: '400A at 60% Duty Cycle' },
          { label: 'Wire Feeding', value: '4-Roll 0.8 / 1.0 / 1.2 mm' },
          { label: 'Cooling System', value: 'Integrated water chiller tank' },
          { label: 'Synergic Curves', value: 'Pre-programmed for MS & SS' },
        ],
        highlights: [
          'Spatter-free low heat input pulse arc technology',
          'Digital synergic one-knob parameter control',
          'High deposition rate on heavy structural assemblies',
        ],
      },
      {
        id: 'wd-02',
        name: 'GI.EN-LASER Precision Laser Welding Station',
        code: 'QTI/LW-MC/01',
        make: 'GI.EN-LASER',
        model: 'GW-1000 Laser Center',
        capacity: '1000W Fiber Laser Beam',
        tag: 'Precision Laser Welding',
        image: '/images/machinery/laser-welder-mc.jpg',
        description:
          'Ultra-fine heat control laser welding station for joining thin-walled sheet metal, stainless battery boxes, and aesthetic cosmetic enclosures without burn-through.',
        specs: [
          { label: 'Laser Power', value: '1 kW Continuous / Pulsed' },
          { label: 'Weld Seam Width', value: '0.5 mm to 2.5 mm' },
          { label: 'Heat Distortion', value: 'Negligible (No rework needed)' },
          { label: 'Materials', value: 'SS304, Mild Steel, Aluminium, Copper' },
        ],
        highlights: [
          'Up to 4x faster than conventional TIG welding',
          'Clean, polished weld seam eliminates post-weld grinding',
          'Hermetic seal capability for pressure-tight vessels',
        ],
      },
      {
        id: 'wd-03',
        name: 'ACRTECH 10KV Industrial Projection Welder',
        code: 'QTI/PW-MC/01',
        make: 'ACRTECH',
        model: 'PW-10KV Pneumatic Press',
        capacity: '10 KVA / Heavy Projection Force',
        tag: 'Fastener & Nut Projection',
        image: '/images/machinery/acrtech-projection-welder.jpg',
        description:
          'High-force pneumatic projection welder specifically designed for welding weld nuts, weld studs, and multi-point embossed sheet reinforcements with water-cooled copper platens.',
        specs: [
          { label: 'Throat Depth', value: '450 mm clearance' },
          { label: 'Electrode Force', value: 'Up to 800 daN pneumatic' },
          { label: 'Microprocessor Control', value: 'Constant Current Secondary Feedback' },
          { label: 'Nut Sizes', value: 'M4 to M12 standard weld nuts' },
        ],
        highlights: [
          'High torque-out resistance on welded automotive nuts',
          'Zero thread damage with specialized copper locators',
          'Pneumatic rapid follow-up ram for consistent forging',
        ],
      },
      {
        id: 'wd-04',
        name: 'NASH 75 KVA Heavy Industrial Spot Welder',
        code: 'QTI/SW-MC/01',
        make: 'NASH',
        model: 'SW-75 Rocker Arm / Pneumatic',
        capacity: '75 KVA High Output',
        tag: 'Sheet Metal Spot Welding',
        image: '/images/machinery/nash-spot-welder.jpg',
        description:
          'Heavy-duty industrial resistance spot welding machine with long water-cooled copper arms for joining sheet metal panels, cabinet enclosures, and multi-layer automotive reinforcement flanges.',
        specs: [
          { label: 'Nominal Power', value: '75 kVA at 50% duty cycle' },
          { label: 'Throat Clearance', value: '600 mm reach' },
          { label: 'Max Sheet Gauge', value: '3.0 mm + 3.0 mm mild steel' },
          { label: 'Water Cooling', value: 'Closed-loop chilled electrode cooling' },
        ],
        highlights: [
          'High shear strength nugget formation tested to AWS standards',
          'Adjustable squeeze, weld, hold, and off cycle timers',
          'Water-cooled chromium copper alloy electrode arms',
        ],
      },
      {
        id: 'wd-05',
        name: 'Heavy Industrial Welded Assembly & Production Line',
        code: 'QTI/WL-MC/01',
        make: 'QUALITECH / MEGMEET',
        model: 'Continuous Multi-Station Welding Bay',
        capacity: 'Multi-Station Structural Weldments',
        tag: 'Chassis Welding Line',
        image: '/images/machinery/welding-line.png',
        description:
          'Full-bay structural welding production line equipped with heavy assembly jigs, fume extraction, digital pulse MIG stations, and dimensional verification checking gauges.',
        specs: [
          { label: 'Stations', value: 'Multi-Bay Dedicated Welding Jigs' },
          { label: 'Power Source', value: 'Digital Inverter Pulse MIG 400A' },
          { label: 'Fixturing', value: 'Pneumatic Clamp Geometric Checking Fixtures' },
          { label: 'Inspection', value: 'Weld Penetration Macro-Etch & Dye Penetrant' },
        ],
        highlights: [
          'High daily output of commercial vehicle cross members and FUPD beams',
          'Heavy pneumatic clamping guarantees distortion control',
          '100% checking gauge inspection on joint geometry',
        ],
      },
      {
        id: 'wd-06',
        name: 'Heavy Pneumatic Multi-Point Projection Welding Station',
        code: 'QTI/PW-MC/02',
        make: 'PROJECTION SPECIALIST',
        model: 'Heavy Pneumatic Series',
        capacity: 'Fastener & Reinforcement Projection',
        tag: 'Pneumatic Projection Welding',
        image: '/images/machinery/projection-welding.png',
        description:
          'High-force pneumatic projection welding machine designed for high-integrity resistance welding of weld nuts, weld studs, and reinforcement brackets to stamped sheet parts.',
        specs: [
          { label: 'Pneumatic Force', value: 'Adjustable Cylinder Clamping Force' },
          { label: 'Cooling', value: 'Internal Closed-Loop Water Cooling' },
          { label: 'Control', value: 'Digital Microprocessor Weld Controller' },
          { label: 'Joints', value: 'Multi-Point Projection & Embossment Welds' },
        ],
        highlights: [
          'High-speed fastener attachment without consumable filler wire',
          'Eliminates weld spatter on internal threads of weld nuts',
          'Pull-out torque tested to rigorous OEM standards',
        ],
      },
      {
        id: 'wd-07',
        name: 'Industrial Pneumatic Resistance Spot Welding Machine',
        code: 'QTI/SW-MC/02',
        make: 'NASH / SPOT SPECIALIST',
        model: 'Industrial Pneumatic Spot Series',
        capacity: 'High-Current Resistance Spot Welding',
        tag: 'Automotive Spot Welding',
        image: '/images/machinery/spot-welding.png',
        description:
          'Heavy pneumatic rocker-arm resistance spot welder featuring long reach water-cooled copper arms for lap welding sheet metal flanges and cabin enclosures.',
        specs: [
          { label: 'Clamping', value: 'Pneumatic Foot Switch Controlled' },
          { label: 'Throat Depth', value: 'Long Reach Deep Throat Arms' },
          { label: 'Electrodes', value: 'Class 2 Chromium Copper (CuCrZr)' },
          { label: 'Nugget Quality', value: 'Certified Weld Nugget Shear Strength' },
        ],
        highlights: [
          'Zero distortion on sheet metal cabin components',
          'Class 2 copper alloy electrodes for maximum conductivity',
          'Chassis sub-assembly and cover panel spot joining',
        ],
      },
    ],
  },

  'powder-coating': {
    slug: 'powder-coating',
    number: '05',
    title: 'Powder Coating & Curing',
    headline: 'Automated Conveyorized Electrostatic Powder Coating Line',
    tagline: 'Durable Protective & Aesthetic Surface Finishing Built to Last',
    description:
      'Complete powder coating division featuring 3 dedicated color booths (Silver, Green, Black), automated overhead transport conveyor, Twin City 15kW high-flow oven blowers, and Danfoss temperature-regulated curing ovens in our Hosur facility.',
    categoryFilterId: 'powder-coating',
    metaBadge: '3 Dedicated Booths • Automated Overhead Conveyor',
    heroMachine: {
      name: 'PARI Multi-Booth Electrostatic Conveyorized Powder Coating Line',
      code: 'QTI/PC-MC/01, 02, 03',
      make: 'PARI INDUSTRIES / DANFOSS',
      model: 'PC-Line Conveyorized Series',
      capacity: '15 KW Blower / 3 Dedicated Booths',
      badge: 'Flagship Surface Coating Line',
      image: '/images/machinery/powder-coating-line.jpg',
      description:
        'Continuous automated overhead conveyor powder coating system equipped with electrostatic spray guns, high-efficiency powder cyclone recovery, and multi-zone hot air circulation curing ovens.',
      specs: [
        { label: 'Number of Booths', value: '3 Dedicated Color Booths (Silver, Green, Black)' },
        { label: 'Conveyor Speed', value: '0.8 – 2.5 m/min adjustable' },
        { label: 'Oven Blower Motor', value: '15 kW Twin City Fan System' },
        { label: 'Curing Temperature', value: '180°C – 220°C precisely regulated' },
        { label: 'Burner System', value: 'Danfoss 0.4 kW Automatic Gas Burner' },
        { label: 'Dry Film Thickness (DFT)', value: '60 – 90 microns uniform' },
        { label: 'Corrosion Resistance', value: '500+ Hours Salt Spray Test (ASTM B117)' },
        { label: 'Powder Recovery', value: 'Multi-Cyclone with 98% powder reuse' },
      ],
      stats: [
        { label: 'Booths', value: '3 Units' },
        { label: 'Curing Temp', value: '220°C' },
        { label: 'DFT Range', value: '60–90 µm' },
        { label: 'Salt Spray', value: '500+ Hours' },
      ],
    },
    featuredMachines: [
      {
        id: 'pc-01',
        name: 'SAFE CON 12 KW Industrial Gas Plant Vaporizer Unit',
        code: 'QTI/GP-MC/01 & 02',
        make: 'SAFE CON',
        model: 'SC-12KW Thermal Series',
        capacity: '12 KW Industrial LPG Vaporizer',
        tag: 'Oven Fuel Vaporization',
        image: '/images/powder-coating-hero.jpg',
        description:
          'Dedicated high-capacity LPG/natural gas vaporizing station feeding constant-pressure gas fuel to all curing oven burners across the powder coating plant with explosion-proof ATEX controls.',
        specs: [
          { label: 'Thermal Capacity', value: '12 kW Continuous Electrical Vaporizer' },
          { label: 'Gas Vaporization Rate', value: '150 kg/hr LPG' },
          { label: 'Output Pressure', value: '0.5 – 2.0 Bar regulated' },
          { label: 'Safety Interlocks', value: 'Explosion-proof ATEX certified' },
        ],
        highlights: [
          'Maintains uninterrupted vapor pressure to all oven burners',
          'Prevents liquid gas freeze-up during cold weather',
          'Automatic dual-circuit safety relief system',
        ],
      },
      {
        id: 'pc-02',
        name: 'TWIN CITY FAN 15KW Industrial Oven Blower Units',
        code: 'QTI/PC0-MC/01 & 02',
        make: 'TWIN CITY FAN INDIA',
        model: 'TCF-15KW High Temp',
        capacity: '15 KW High-Flow Air Circulation',
        tag: 'Thermal Air Circulation',
        image: '/images/machinery/twincity-oven-blower.jpg',
        description:
          'High-volume forced hot air circulation blowers ensuring uniform temperature gradient across all points of the baking oven chamber for complete polymer crosslinking.',
        specs: [
          { label: 'Motor Power', value: '15 kW × 2 Units' },
          { label: 'Air Volume Flow', value: '12,000 CFM' },
          { label: 'Operating Temp', value: 'Up to 250°C continuous' },
          { label: 'Impeller Design', value: 'Heat-dissipating backward inclined alloy' },
        ],
        highlights: [
          'Zero cold spots across the entire curing tunnel',
          'Ensures uniform gloss and impact-resistant adhesion',
          'Thermally insulated casing minimizes heat loss',
        ],
      },
      {
        id: 'pc-03',
        name: 'DANFOSS Automatic High-Efficiency Oven Burners',
        code: 'QTI/PCB-MC/01',
        make: 'DANFUSS',
        model: 'DF-04 Precision Burner',
        capacity: '0.4 KW Modulating Flame Control',
        tag: 'Precision Thermal Control',
        image: '/images/machinery/danfoss-oven-burner.jpg',
        description:
          'Fully modulated gas burners paired with digital PID controllers to maintain curing oven air temperature within ±2°C of setpoint.',
        specs: [
          { label: 'Thermal Output', value: '250,000 kcal/hr' },
          { label: 'Fuel Source', value: 'LPG / Natural Gas with SafeCon Vaporizer' },
          { label: 'Temperature Tolerance', value: '±2°C across baking cycle' },
          { label: 'Safety Interlocks', value: 'Flame ionization sensor & purge cycle' },
        ],
        highlights: [
          'Fast heat-up time from cold start',
          'Clean combustion eliminates soot on finished surfaces',
          'Automatic flame modulation reduces energy consumption',
        ],
      },
      {
        id: 'pc-04',
        name: 'PARI Automated Overhead Monorail Conveyor Transport Track',
        code: 'QTI/PCC-MC/01',
        make: 'PARI INDUSTRIES',
        model: 'Heavy Duty 5 HP Monorail',
        capacity: '5 HP Motor / 50 kg per hanger',
        tag: 'Automated Transport Track',
        image: '/images/powder-coating-hero.jpeg',
        description:
          'Continuous enclosed-track overhead conveyor transporting components seamlessly from booth spraying through the baking tunnel to the cooling inspection zone.',
        specs: [
          { label: 'Drive Power', value: '5 HP Variable Frequency Drive (VFD)' },
          { label: 'Track Length', value: '120 meters closed loop' },
          { label: 'Hanger Pitch', value: '600 mm spacing' },
          { label: 'Max Load per Hanger', value: '50 kg' },
        ],
        highlights: [
          'Variable speed adjustment matching component thickness',
          'Bi-planar track negotiates tight horizontal & vertical turns',
          'Lubrication-free sealed bearings inside heated zones',
        ],
      },
      {
        id: 'pc-05',
        name: '180-Meter Automated Overhead Conveyor Powder Coating Line',
        code: 'QTI/PC-MC/04',
        make: 'PARI / CONVEYOR SPECIALIST',
        model: '180-Meter Continuous Conveyor System',
        capacity: '8,000 Sq.Ft Output Per Shift',
        tag: 'Continuous Conveyor Line',
        image: '/images/machinery/powder-coating-conveyor-line.png',
        description:
          'State-of-the-art 180-meter continuous overhead conveyor powder coating system at Qualitech Hosur Works achieving 8,000 sq.ft output per shift with automated electrostatic coating and multi-zone hot air curing.',
        specs: [
          { label: 'Conveyor Length', value: '180 Meters Continuous Loop' },
          { label: 'Shift Output', value: '8,000 Sq.Ft Achieved Output Per Shift' },
          { label: 'Coating Booths', value: 'Multi-Color Automated Electrostatic' },
          { label: 'Curing Method', value: 'Multi-Zone Heated Air Circulation Oven' },
        ],
        highlights: [
          '180-meter high-capacity continuous transport loop',
          'Consistent 70-90 micron uniform dry film thickness (DFT)',
          'High-speed batch and serial automotive component throughput',
        ],
      },
      {
        id: 'pc-06',
        name: 'CME Environmental Salt Spray Corrosion Testing Chamber',
        code: 'QTI/QC-LAB/01',
        make: 'CME LAB SYSTEMS',
        model: 'Industrial Environmental Test Chamber',
        capacity: 'ASTM B117 / ISO 9227 Testing Standard',
        tag: 'Corrosion Testing Lab',
        image: '/images/facility/cme-salt-spray-testing-machine.png',
        description:
          'Dedicated in-house CME environmental salt spray corrosion test chamber ensuring all powder-coated, electroplated, and phosphated automotive components exceed 500 hours of continuous salt spray without corrosion.',
        specs: [
          { label: 'Testing Standard', value: 'ASTM B117 & ISO 9227 Compliance' },
          { label: 'Salt Spray Atmosphere', value: '5% NaCl Neutral Salt Spray Fog' },
          { label: 'Chamber Temperature', value: 'Precise 35°C Controlled Zone' },
          { label: 'Verification', value: 'Zero Rust / Blistering at 500+ Hours' },
        ],
        highlights: [
          'In-house certified salt spray chamber for real-time batch testing',
          'Automotive OEM corrosion verification documentation',
          'Ensures robust environmental protection on all Qualitech products',
        ],
      },
    ],
  },

  'phosphating': {
    slug: 'phosphating',
    number: '06',
    title: 'Phosphating & Pre-Treatment',
    headline: 'Multi-Stage Chemical Immersion Phosphating & Conversion Line',
    tagline: 'Foundational Corrosion Protection, Pre-Treatment & Coating Bonding',
    description:
      'Complete chemical pre-treatment division featuring multi-stage immersion tanks, Danfoss heated degreasing and phosphating burners, Riello dry-off ovens, and a 25 HP heavy-duty shot blasting unit in Hosur. Creating the foundational crystal conversion layer for maximum paint adhesion.',
    categoryFilterId: 'powder-coating',
    categories: [
      {
        title: 'Chemical Pre-Treatment',
        subtitle: 'Phosphating',
        items: ['Chemical degreasing', 'Multi-stage immersion phosphating', 'Heated process tanks with burners', 'Dry-off oven'],
      },
      {
        title: 'Mechanical Pre-Treatment',
        subtitle: 'Shot Blasting',
        items: ['Shot blasting unit', 'Rust and scale removal', 'Surface profile for coating adhesion'],
      },
    ],
    metaBadge: '7-Tank Immersion Process • 25 HP Shot Blasting',
    heroMachine: {
      name: 'Multi-Stage Chemical Immersion Phosphating & Pre-Treatment Line',
      code: 'QTI/PSB & DGB Line',
      make: 'DANFUSS / RIELLO / QTI',
      model: '7-Stage Zinc Phosphating Line',
      capacity: 'Multi-Stage Immersion with Hoist System',
      badge: 'Flagship Pre-Treatment Facility',
      image: '/images/machinery/phosphating-line-hero.jpg',
      description:
        'Complete automated surface preparation system comprising chemical degreasing, acid pickling, surface activation, fine-grain zinc phosphating conversion, and hot de-mineralized passivation sealing.',
      specs: [
        { label: 'Process Sequence', value: '7-Stage Immersion: Degrease → Rinse → Derust → Rinse → Activate → Phosphate → Passivate' },
        { label: 'Tank Volume', value: '3,000 Liters per process tank' },
        { label: 'Heating Method', value: 'Danfoss 0.4kW Immersion Burners' },
        { label: 'Coating Type', value: 'Fine-Grain Zinc / Iron Phosphate Conversion' },
        { label: 'Coating Weight', value: '2.5 – 4.5 g/m² (ISO 9717 compliant)' },
        { label: 'Dry-Off Oven', value: 'Riello 3.7kW Hot Air Dry-Off Station' },
        { label: 'Material Handling', value: 'Motorized Overhead Hoist Crane System' },
        { label: 'Corrosion Standard', value: 'ASTM B117 / IS 3618 Class A' },
      ],
      stats: [
        { label: 'Process', value: '7 Stages' },
        { label: 'Coating Weight', value: '2.5–4.5 g/m²' },
        { label: 'Tank Volume', value: '3,000 L' },
        { label: 'Standard', value: 'ISO 9717' },
      ],
    },
    featuredMachines: [
      {
        id: 'ph-01',
        name: 'Industrial Heavy Duty 25 HP Shot Blasting Chamber',
        code: 'QTI/SB-MC/01',
        make: 'QTI INDUSTRIAL',
        model: 'SB-25HP Wheel Blast',
        capacity: '25 HP Blast Turbine / Sa 2.5 Profile',
        tag: 'Mechanical Scale Removal',
        image: '/images/phosphating-hero.jpg',
        description:
          'High-power centrifugal wheel shot blasting unit for descaling heavy hot-rolled steel plates, weldments, and forgings to Sa 2.5 white-metal purity before chemical treatment.',
        specs: [
          { label: 'Drive Motor', value: '25 HP High-Velocity Blast Wheel' },
          { label: 'Abrasive Media', value: 'Steel Shot S280 / S330 & Grit G40' },
          { label: 'Surface Profile', value: 'Sa 2.5 / 40 – 70 µm anchor pattern' },
          { label: 'Dust Collector', value: 'Pulse-jet cartridge filtration unit' },
        ],
        highlights: [
          'Removes stubborn mill scale, heavy rust, and weld slag',
          'Produces mechanical anchor profile for maximum adhesion',
          'Handles fabricated assemblies and heavy plate blanks',
        ],
      },
      {
        id: 'ph-02',
        name: 'DANFOSS Chemical Degreasing & Heated Phosphating Burners',
        code: 'QTI/DGB-MC/01',
        make: 'DANFUSS',
        model: 'KOD / DGB Precision Series',
        capacity: '0.4 KW Immersion Heat Source',
        tag: 'Heated Chemical Treatment',
        image: '/images/machinery/danfoss-degreasing-burner.jpg',
        description:
          'Heated burner units maintaining alkaline degreasing tanks at 65°C – 75°C to saponify and eliminate all machining oils, stamping lubricants, and greases before acid conversion.',
        specs: [
          { label: 'Heating Output', value: '180,000 kcal/hr per burner' },
          { label: 'Operating Temp', value: '65°C – 75°C tightly regulated' },
          { label: 'Thermocouple', value: 'PT100 chemical-sheathed sensors' },
          { label: 'Ignition', value: 'Electronic spark with flame monitoring' },
        ],
        highlights: [
          'Complete oil and lubricant removal verified by water break test',
          'Ensures spotless chemical contact for phosphating reagents',
          'Low-maintenance stainless combustion chambers',
        ],
      },
      {
        id: 'ph-03',
        name: 'RIELLO Hot Air Dry-Off Baking Oven & Blower Station',
        code: 'QTI/DO-MC/01',
        make: 'RIELLO',
        model: 'DO-3.7KW Oven Station',
        capacity: '3.7 KW Blower / 120°C Rapid Dry',
        tag: 'Moisture Evaporation',
        image: '/images/machinery/riello-dryoff-oven.jpg',
        description:
          'Dedicated dry-off oven immediately evaporating all residual moisture and water droplets from parts exiting the passivation tank before powder application.',
        specs: [
          { label: 'Blower Power', value: '3.7 kW centrifugal fan' },
          { label: 'Operating Temp', value: '110°C – 130°C hot dry air' },
          { label: 'Air Circulation', value: 'Downward laminar heated airflow' },
          { label: 'Cycle Time', value: '8 – 12 minutes rapid drying' },
        ],
        highlights: [
          'Prevents flash rust on freshly phosphated steel',
          'Eliminates pinholes and bubbling in subsequent powder coating',
          'Energy-efficient recirculation plenum chamber',
        ],
      },
      {
        id: 'ph-04',
        name: 'DANFOSS KOD Heated Pre-Treatment Burner Unit',
        code: 'QTI/KOD-MC/01',
        make: 'DANFUSS',
        model: 'KOD-04 Precision Series',
        capacity: '0.4 KW Direct Immersion',
        tag: 'Chemical Bath Heating',
        image: '/images/machinery/danfoss-oven-burner.jpg',
        description:
          'Dedicated heated burner unit maintaining intermediate chemical rinse and phosphating accelerator baths at constant temperature for uniform crystalline coating weight.',
        specs: [
          { label: 'Thermal Output', value: '160,000 kcal/hr' },
          { label: 'Heating Method', value: 'Titanium indirect immersion tube' },
          { label: 'Temperature Range', value: '45°C – 60°C constant' },
          { label: 'Safety Cutoff', value: 'Low liquid level interlock' },
        ],
        highlights: [
          'Accelerates fine-grain phosphate crystal formation',
          'Prevents thermal fluctuation in chemical reaction bath',
          'Acid-resistant titanium tube construction',
        ],
      },
      {
        id: 'ph-05',
        name: 'Modern Electroplating & Chemical Pre-Treatment Interior Line',
        code: 'QTI/PT-MC/05',
        make: 'QUALITECH / PRE-TREATMENT',
        model: 'Enclosed Multi-Stage Chemical System',
        capacity: 'Full Immersion Chemical Pre-Treatment',
        tag: 'Chemical Cleaning Line',
        image: '/images/machinery/pre-treatment-line.png',
        description:
          'Industrial multi-stage chemical pre-treatment and electroplating interior line ensuring thorough degreasing, acid descaling, zinc phosphate coating, and de-mineralized passivation before surface coating.',
        specs: [
          { label: 'Process Stages', value: '7-Tank Immersion & Spray Pre-Treatment' },
          { label: 'Chemical Conversion', value: 'Fine-Grain Zinc Phosphate Coating' },
          { label: 'Bath Heating', value: 'Modulating Diesel Bath Heating Burners' },
          { label: 'Quality Verification', value: 'Coating Weight & Microstructure Checks' },
        ],
        highlights: [
          'Eliminates all oils, mill scale, and microscopic oxidation',
          'Micro-crystalline zinc phosphate creates superior coating adhesion',
          'Foundation of Qualitech’s 500+ hour corrosion protection guarantee',
        ],
      },
    ],
  },
};
