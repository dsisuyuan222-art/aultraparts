
/* ================= 业务数据（CRM-aligned catalog data） ================= */
/* ================= CRM-aligned catalog data ================= */
/* Generated from Pingbu Qingyun CRM products. Categories follow CRM. */
/* ================= CRM-aligned catalog data ================= */
/* Generated from Pingbu Qingyun CRM products. Categories follow CRM. */
const CATS = [
  {
    "id": "ign",
    "code": "IG",
    "es": "Encendido y precalentamiento",
    "en": "Ignition & Preheating",
    "zh": "点火和预热"
  },
  {
    "id": "fuel",
    "code": "FU",
    "es": "Sistema de combustible",
    "en": "Fuel Supply System",
    "zh": "燃油供应系统"
  },
  {
    "id": "brake",
    "code": "BR",
    "es": "Sistema de frenos",
    "en": "Brake System",
    "zh": "制动系统"
  },
  {
    "id": "sen",
    "code": "SE",
    "es": "Sensores, relés y unidades de control",
    "en": "Sensors, Relays & Control Units",
    "zh": "传感器、继电器、控制单元"
  },
  {
    "id": "eng",
    "code": "EN",
    "es": "Partes de motor",
    "en": "Engine Parts",
    "zh": "发动机零件"
  },
  {
    "id": "cool",
    "code": "CO",
    "es": "Sistema de refrigeración",
    "en": "Cooling System",
    "zh": "冷却系统"
  },
  {
    "id": "sus",
    "code": "SU",
    "es": "Suspensión y brazos",
    "en": "Suspension & Arms",
    "zh": "悬架和臂"
  },
  {
    "id": "ste",
    "code": "ST",
    "es": "Sistema de dirección",
    "en": "Steering System",
    "zh": "转向系统"
  },
  {
    "id": "elec",
    "code": "EL",
    "es": "Sistema eléctrico",
    "en": "Electrical Parts",
    "zh": "电器"
  },
  {
    "id": "kit",
    "code": "KI",
    "es": "Kits de reparación y juntas",
    "en": "Repair Kits & Gasket Sets",
    "zh": "修理包与垫片套装"
  }
];

const SUBCATS = {
  "ign": [
    {
      "id": "ign-s01",
      "es": "Bobinas de encendido",
      "en": "Ignition Coils",
      "zh": "点火线圈"
    },
    {
      "id": "ign-s02",
      "es": "Bujías",
      "en": "Spark Plugs",
      "zh": "火花塞"
    },
    {
      "id": "ign-s03",
      "es": "Cables de bujía",
      "en": "Ignition Wire Sets",
      "zh": "点火线"
    },
    {
      "id": "ign-s04",
      "es": "Distribuidores",
      "en": "Distributors",
      "zh": "分电器"
    },
    {
      "id": "ign-s05",
      "es": "Bujías de precalentamiento",
      "en": "Glow Plugs",
      "zh": "预热塞"
    },
    {
      "id": "ign-s06",
      "es": "Otros",
      "en": "Other",
      "zh": "其他"
    }
  ],
  "fuel": [
    {
      "id": "fuel-s01",
      "es": "Conjunto de bomba de combustible",
      "en": "Fuel Pump Assemblies",
      "zh": "燃油泵组件"
    },
    {
      "id": "fuel-s02",
      "es": "Inyectores de combustible",
      "en": "Fuel Injectors",
      "zh": "燃油喷射器"
    },
    {
      "id": "fuel-s03",
      "es": "Sensor de nivel de combustible",
      "en": "Fuel Level Sensors",
      "zh": "燃油液位传感器"
    },
    {
      "id": "fuel-s04",
      "es": "Bomba de combustible",
      "en": "Fuel Pumps",
      "zh": "燃油泵"
    }
  ],
  "brake": [
    {
      "id": "brake-s01",
      "es": "Pastillas de freno",
      "en": "Brake Pads",
      "zh": "刹车片"
    },
    {
      "id": "brake-s02",
      "es": "Zapatas de freno",
      "en": "Brake Shoes",
      "zh": "刹车蹄"
    },
    {
      "id": "brake-s03",
      "es": "Cilindro maestro de freno",
      "en": "Brake Master Cylinder",
      "zh": "刹车总泵"
    },
    {
      "id": "brake-s04",
      "es": "Manguera de freno",
      "en": "Brake Hose",
      "zh": "刹车软管"
    },
    {
      "id": "brake-s05",
      "es": "Sensor de desgaste de pastillas",
      "en": "Brake Pad Wear Sensor",
      "zh": "刹车片磨损传感器"
    },
    {
      "id": "brake-s06",
      "es": "Cilindro de rueda de freno",
      "en": "Brake Wheel Cylinder",
      "zh": "刹车分泵"
    },
    {
      "id": "brake-s07",
      "es": "Discos de freno",
      "en": "Brake Discs",
      "zh": "刹车盘"
    },
    {
      "id": "brake-s08",
      "es": "Caliper de freno",
      "en": "Brake Caliper",
      "zh": "刹车钳"
    }
  ],
  "sen": [
    {
      "id": "sen-s01",
      "es": "Sensor de posición del cigüeñal",
      "en": "Crankshaft Position Sensor",
      "zh": "曲轴位置传感器"
    },
    {
      "id": "sen-s02",
      "es": "Sensor de oxígeno",
      "en": "Oxygen Sensor",
      "zh": "氧传感器"
    },
    {
      "id": "sen-s03",
      "es": "Sensor de velocidad de rueda ABS",
      "en": "ABS Wheel Speed Sensor",
      "zh": "轮速传感器"
    },
    {
      "id": "sen-s04",
      "es": "Sensor de posición del árbol de levas",
      "en": "Camshaft Position Sensor",
      "zh": "凸轮轴位置传感器"
    },
    {
      "id": "sen-s05",
      "es": "Sensor de temperatura del refrigerante",
      "en": "Coolant Temperature Sensor",
      "zh": "水温传感器"
    },
    {
      "id": "sen-s06",
      "es": "Otros",
      "en": "Other",
      "zh": "其他"
    },
    {
      "id": "sen-s07",
      "es": "Sensor de posición de mariposa",
      "en": "Throttle Position Sensor",
      "zh": "节气门位置传感器"
    },
    {
      "id": "sen-s08",
      "es": "Caudalímetro",
      "en": "Mass Air Flow Sensor",
      "zh": "空气流量传感器"
    },
    {
      "id": "sen-s09",
      "es": "Sensor MAP",
      "en": "Intake Pressure Sensor",
      "zh": "进气压力传感器"
    },
    {
      "id": "sen-s10",
      "es": "Válvula de control de ralentí",
      "en": "Idle Air Control Valve",
      "zh": "怠速控制阀"
    },
    {
      "id": "sen-s11",
      "es": "Sensor de detonación",
      "en": "Knock Sensor",
      "zh": "爆震传感器"
    },
    {
      "id": "sen-s12",
      "es": "Sensor de presión de aceite",
      "en": "Oil Pressure Sensor",
      "zh": "机油压力传感器"
    },
    {
      "id": "sen-s13",
      "es": "Sensor de nivel de aceite",
      "en": "Oil Level Sensor",
      "zh": "油位传感器"
    },
    {
      "id": "sen-s14",
      "es": "Solenoide VVT",
      "en": "VVT Solenoid Valve",
      "zh": "VVT电磁阀"
    },
    {
      "id": "sen-s15",
      "es": "Sensor de impacto lateral",
      "en": "Side Impact Sensor",
      "zh": "侧撞传感器"
    }
  ],
  "eng": [
    {
      "id": "eng-s01",
      "es": "Polea tensora",
      "en": "Tensioner & Pulley",
      "zh": "张紧轮/皮带轮"
    },
    {
      "id": "eng-s02",
      "es": "Junta de tapa de válvulas",
      "en": "Valve Cover Gasket",
      "zh": "气门室盖垫"
    },
    {
      "id": "eng-s03",
      "es": "Correa de transmisión",
      "en": "Drive Belt",
      "zh": "皮带"
    },
    {
      "id": "eng-s04",
      "es": "Soporte de motor",
      "en": "Engine Mount",
      "zh": "机脚胶"
    },
    {
      "id": "eng-s05",
      "es": "Correa de distribución",
      "en": "Timing Belt",
      "zh": "正时皮带"
    },
    {
      "id": "eng-s06",
      "es": "Correa poli-V",
      "en": "V-Ribbed Belt",
      "zh": "V型皮带"
    },
    {
      "id": "eng-s07",
      "es": "Tapa de válvulas",
      "en": "Valve Cover",
      "zh": "气门室盖"
    },
    {
      "id": "eng-s08",
      "es": "Distribución variable VVT",
      "en": "Variable Valve Timing",
      "zh": "可变气门正时"
    },
    {
      "id": "eng-s09",
      "es": "Cadena de caja de transferencia",
      "en": "Transfer Case Chain",
      "zh": "分动箱链条"
    },
    {
      "id": "eng-s10",
      "es": "Pistones",
      "en": "Pistons",
      "zh": "活塞"
    },
    {
      "id": "eng-s11",
      "es": "Retenes y juntas",
      "en": "Oil Seals & Gaskets",
      "zh": "油封与垫片"
    },
    {
      "id": "eng-s12",
      "es": "Cuerpo de mariposa y válvula IAC",
      "en": "Throttle Body & Idle Valve",
      "zh": "节气门与怠速阀"
    },
    {
      "id": "eng-s13",
      "es": "Válvula PCV",
      "en": "PCV Valve",
      "zh": "PCV阀"
    },
    {
      "id": "eng-s14",
      "es": "Otros",
      "en": "Other",
      "zh": "其他"
    },
    {
      "id": "eng-s15",
      "es": "Junta de culata",
      "en": "Cylinder Head Gasket",
      "zh": "气缸垫"
    },
    {
      "id": "eng-s16",
      "es": "Motor de arranque",
      "en": "Starter Motor",
      "zh": "起动机"
    },
    {
      "id": "eng-s17",
      "es": "Cubierta de correa de distribución",
      "en": "Timing Belt Cover",
      "zh": "正时皮带外盖"
    },
    {
      "id": "eng-s18",
      "es": "Turbocompresor",
      "en": "Turbocharger",
      "zh": "涡轮增压器"
    }
  ],
  "cool": [
    {
      "id": "cool-s01",
      "es": "Bomba de agua",
      "en": "Water Pump",
      "zh": "水泵"
    }
  ],
  "sus": [
    {
      "id": "sus-s01",
      "es": "Brazos de control",
      "en": "Control Arms",
      "zh": "控制臂"
    },
    {
      "id": "sus-s02",
      "es": "Bieletas estabilizadoras",
      "en": "Stabilizer Links",
      "zh": "平衡杆连杆"
    },
    {
      "id": "sus-s03",
      "es": "Rótulas",
      "en": "Ball Joints",
      "zh": "球头"
    },
    {
      "id": "sus-s04",
      "es": "Amortiguadores",
      "en": "Shock Absorbers",
      "zh": "减震器"
    },
    {
      "id": "sus-s05",
      "es": "Bujes",
      "en": "Bushings",
      "zh": "衬套"
    },
    {
      "id": "sus-s06",
      "es": "Bases de amortiguador",
      "en": "Shock Mounts",
      "zh": "减震器顶胶"
    },
    {
      "id": "sus-s07",
      "es": "Bujes de barra estabilizadora",
      "en": "Stabilizer Bar Bushings",
      "zh": "平衡杆支座"
    },
    {
      "id": "sus-s08",
      "es": "Barra estabilizadora",
      "en": "Sway Bars",
      "zh": "平衡杆"
    },
    {
      "id": "sus-s09",
      "es": "Otros",
      "en": "Other",
      "zh": "其他"
    }
  ],
  "ste": [
    {
      "id": "ste-s01",
      "es": "Terminales de dirección",
      "en": "Tie Rod Ends",
      "zh": "转向拉杆球头"
    },
    {
      "id": "ste-s02",
      "es": "Barras axiales",
      "en": "Axial Rods",
      "zh": "轴向杆"
    },
    {
      "id": "ste-s03",
      "es": "Depósito de dirección hidráulica",
      "en": "Power Steering Reservoirs",
      "zh": "动力转向油壶"
    },
    {
      "id": "ste-s04",
      "es": "Otros",
      "en": "Other",
      "zh": "其他"
    }
  ],
  "elec": [
    {
      "id": "elec-s01",
      "es": "Espiral de airbag",
      "en": "Clock Springs",
      "zh": "时钟弹簧"
    },
    {
      "id": "elec-s02",
      "es": "Sensores TPMS",
      "en": "TPMS Sensors",
      "zh": "胎压传感器"
    },
    {
      "id": "elec-s03",
      "es": "Sensores de aparcamiento",
      "en": "Parking Sensors",
      "zh": "倒车雷达探头"
    }
  ],
  "kit": [
    {
      "id": "kit-s01",
      "es": "Juego completo de juntas",
      "en": "Full Gasket Set",
      "zh": "全套垫片"
    }
  ]
};

/* Products carry their own sub-category id; SUBMAP is retained for compatibility. */
const SUBMAP = {};

const MAKES = [
  {mk:'Toyota', models:['Hilux','Corolla','Yaris','RAV4']},
  {mk:'Chevrolet', models:['Cruze','Aveo','Spark','S10']},
  {mk:'Nissan', models:['Versa','Sentra','Frontier','NP300']},
  {mk:'Volkswagen', models:['Gol','Saveiro','Jetta','Amarok']},
  {mk:'Ford', models:['Ranger','Fiesta','EcoSport']},
  {mk:'Hyundai', models:['Accent','Tucson','Elantra']},
  {mk:'Kia', models:['Rio','Sportage','Picanto']},
  {mk:'Fiat', models:['Palio','Uno','Strada']},
  {mk:'Renault', models:['Logan','Duster','Sandero']},
  {mk:'Peugeot', models:['208','301','Partner']},
  {mk:'Honda', models:['Civic','CR-V','Fit']},
  {mk:'Mitsubishi', models:['L200','Montero']}
];

/* Product counts for lightweight category rendering. */
const CAT_COUNTS = {"ign": 924, "fuel": 261, "brake": 236, "sen": 630, "eng": 481, "cool": 36, "sus": 536, "ste": 101, "elec": 143, "kit": 235};


/* 业务员信息（占位，替换成真实姓名与号码即可） */
const SALES = {
  name:'Vivian', wa:'+86 191 2053 0458', waRaw:'8619120530458', email:'david@aultra-parts.com',
  team:[
    { id:'vivian', name:'Vivian', title:{es:'Gerente de ventas',en:'Sales Manager',zh:'销售经理',ru:'Менеджер по продажам',fr:'Responsable des ventes',ar:'مديرة المبيعات'}, wa:'+86 191 2053 0458', waRaw:'8619120530458', mail:'vivian@aultra-parts.com', photo:'assets/images/7017f74daec09a6ee9a4.jpg' },
    { id:'david', name:'David', title:{es:'CEO',en:'CEO',zh:'CEO',ru:'CEO',fr:'CEO',ar:'الرئيس التنفيذي'}, wa:'+86 131 4376 0763', waRaw:'8613143760763', mail:'david@aultra-parts.com', photo:'assets/images/david-avatar.jpg' }
  ]
};

/* 销售团队（占位，姓名/头像/号码按实际替换；assets/team 下同名图替换即可） */
const TEAM = [
  { id:'vivian', name:'Vivian', photo:'assets/images/7017f74daec09a6ee9a4.jpg', waRaw:'8619120530458',
    title:{ es:'Gerente de ventas', en:'Sales Manager', zh:'销售经理', ru:'Менеджер по продажам', fr:'Responsable des ventes', ar:'مديرة المبيعات' },
    role:{ es:'Cuentas internacionales. Suspensión, frenos y verificación de referencias cruzadas.',
           en:'International accounts. Suspension, brakes and cross-reference checking.',
           ru:'Международные клиенты. Подвеска, тормоза и сверка кросс-номеров.' } },
  { id:'david', name:'David', photo:'assets/images/david-avatar.jpg', waRaw:'8613143760763',
    title:{ es:'CEO', en:'CEO', zh:'CEO', ru:'CEO', fr:'CEO', ar:'الرئيس التنفيذي' },
    role:{ es:'Cotizaciones y listas de referencias. Motor, encendido y sensores.',
           en:'Quotes and reference lists. Engine, ignition and sensors.',
           ru:'Просчёты и списки позиций. Двигатель, зажигание и датчики.' } }
];

  
