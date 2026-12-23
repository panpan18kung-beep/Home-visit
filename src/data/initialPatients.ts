import type { Patient } from '../types/patient';

export const PHARMACIST_INFO = {
  name: 'ภก.กิตติพงศ์ วงศ์สุวรรณ',
  role: 'เภสัชกรชำนาญการ',
  facility: 'รพ.สต.สุเทพ จ.เชียงใหม่',
};

export const INITIAL_PATIENTS: Patient[] = [
  {
    hn: '6401289',
    name: 'นายสมชาย ใจดี',
    age: 72,
    avatar: '/src/assets/images/patient_somchai_1798042696192.jpg',
    risks: ['Warfarin', 'High-Alert Drugs', 'Polypharmacy'],
    allergy: 'Penicillin (ผื่นลมพิษรุนแรง), Sulfa',
    hasAllergy: true,
    conditions: 'AF, ความดันโลหิตสูง, เบาหวานชนิดที่ 2',
    coverage: 'สิทธิบัตรทอง (UC)',
    caregiver: 'น.ส.สุดา ใจดี (บุตรสาว) • 081-945-2218',
    address: 'ต.สุเทพ อ.เมือง จ.เชียงใหม่',
    coords: '18.7883,98.9853',
    lastVisit: '18 ธ.ค. 2569',
    lastSummary:
      'INR ล่าสุด 3.4, BP 164/96 mmHg พบจ้ำเลือดบริเวณแขนซ้าย แนะนำใช้ตลับยา 7 วันและส่งต่อคลินิก Warfarin',
    redFlagReason: 'INR 3.4',
    teamComments: [
      {
        id: 'tc-1',
        author: 'พญ.อรุณี (อายุรศาสตร์)',
        role: 'แพทย์ประจำคลินิก',
        timestamp: '18 ธ.ค. 16:40',
        message: 'ปรับลด Warfarin เหลือ 2.5 mg/วัน และนัดเจาะ INR ซ้ำใน 7 วัน',
      },
      {
        id: 'tc-2',
        author: 'ภก.กิตติพงศ์ วงศ์สุวรรณ',
        role: 'เภสัชกรเยี่ยมบ้าน',
        timestamp: '18 ธ.ค. 15:10',
        message: 'สอนบุตรสาวสังเกตสัญญาณเลือดออกผิดปกติ เช่น ถ่ายดำ ปัสสาวะเป็นเลือด และงดสมุนไพรที่มีผลต่อ INR',
      },
    ],
    medications: [
      {
        id: 'm-1',
        name: 'Warfarin 3 mg / 2.5 mg',
        dosage: '1 เม็ด (ตามคำสั่งแพทย์ล่าสุด 2.5 mg)',
        schedule: 'วันละ 1 ครั้ง ก่อนนอน',
        highAlert: true,
        note: 'เฝ้าระวัง INR เป้าหมาย 2.0–3.0',
      },
      {
        id: 'm-2',
        name: 'Amlodipine 10 mg',
        dosage: '1 เม็ด',
        schedule: 'วันละ 1 ครั้ง หลังอาหารเช้า',
      },
      {
        id: 'm-3',
        name: 'Losartan 50 mg',
        dosage: '1 เม็ด',
        schedule: 'วันละ 1 ครั้ง หลังอาหารเช้า',
      },
      {
        id: 'm-4',
        name: 'Metformin 500 mg',
        dosage: '1 เม็ด',
        schedule: 'วันละ 2 ครั้ง หลังอาหารเช้า–เย็น',
      },
    ],
    visits: [
      {
        id: 'v-101',
        date: '18 ธ.ค. 2569',
        clinician: 'ภก.กิตติพงศ์ วงศ์สุวรรณ',
        sbp: 164,
        dbp: 96,
        dtx: 148,
        inr: 3.4,
        adherence: 80,
        drps: ['Non-adherence', 'ADR'],
        soap: 'S: ผู้ป่วยแจ้งว่าบางวันลืมรับประทานยา Warfarin และมีจ้ำเลือดที่แขนซ้าย\nO: BP 164/96 mmHg, DTX 148 mg/dL, INR 3.4\nA: พบภาวะ INR สูงกว่าเป้าหมายและสงสัย ADR ร่วมกับการทานยาไม่สม่ำเสมอ\nP: จัดตลับยา 7 วัน และส่งต่อคลินิก Warfarin เพื่อปรับขนาดยา',
        summary:
          'INR ล่าสุด 3.4, BP 164/96 mmHg พบจ้ำเลือดบริเวณแขนซ้าย แนะนำใช้ตลับยา 7 วันและส่งต่อคลินิก Warfarin',
        resolved: false,
      },
      {
        id: 'v-100',
        date: '4 ธ.ค. 2569',
        clinician: 'ภก.กิตติพงศ์ วงศ์สุวรรณ',
        sbp: 138,
        dbp: 84,
        dtx: 136,
        inr: 2.5,
        adherence: 92,
        drps: [],
        soap: 'S: อาการทั่วไปปกติ ไม่มีเลือดออกตามไรฟันหรือจ้ำเลือด\nO: BP 138/84 mmHg, DTX 136 mg/dL, INR 2.5\nA: คุมอาการและค่า INR อยู่ในเกณฑ์เป้าหมาย\nP: คงแผนการรักษาเดิมและนัดเยี่ยมติดตามอีก 2 สัปดาห์',
        summary: 'INR 2.5 อยู่ในเป้าหมาย ความดันและระดับน้ำตาลควบคุมได้ดี',
        resolved: true,
      },
    ],
  },
  {
    hn: '6508421',
    name: 'นางสมศรี รักษาสุข',
    age: 68,
    avatar: '/src/assets/images/patient_somsri_1798042697670.jpg',
    risks: ['Insulin', 'Polypharmacy'],
    allergy: 'ไม่พบประวัติแพ้ยา',
    hasAllergy: false,
    conditions: 'เบาหวานชนิดที่ 2, ไขมันในเลือดสูง, ข้อเข่าเสื่อม',
    coverage: 'สิทธิข้าราชการ',
    caregiver: 'นายมานะ รักษาสุข (สามี) • 089-712-4409',
    address: 'ต.สุเทพ อ.เมือง จ.เชียงใหม่',
    coords: '18.7950,98.9520',
    lastVisit: '20 ธ.ค. 2569',
    lastSummary:
      'DTX 268 mg/dL พบยาชุดแก้ปวดข้อจากร้านชำ และฉีดอินซูลินซ้ำจุดเดิม แนะนำหมุนตำแหน่งฉีดและหยุดยาชุด',
    redFlagReason: 'DTX 268',
    teamComments: [
      {
        id: 'tc-3',
        author: 'พยาบาลวิชาชีพ วิภา (รพ.สต.)',
        role: 'พยาบาลเวชปฏิบัติ',
        timestamp: '20 ธ.ค. 14:15',
        message: 'นัดติดตามการหมุนตำแหน่งฉีดอินซูลินซ้ำอีก 3 วัน',
      },
    ],
    medications: [
      {
        id: 'm-5',
        name: 'Insulin NPH (100 IU/mL)',
        dosage: '18 ยูนิต เช้า / 12 ยูนิต เย็น',
        schedule: 'ฉีดใต้ผิวหนังก่อนอาหาร 30 นาที',
        highAlert: true,
        note: 'ตรวจสอบตำแหน่งฉีดป้องกัน Lipohypertrophy',
      },
      {
        id: 'm-6',
        name: 'Metformin 850 mg',
        dosage: '1 เม็ด',
        schedule: 'วันละ 2 ครั้ง หลังอาหารเช้า–เย็น',
      },
      {
        id: 'm-7',
        name: 'Simvastatin 20 mg',
        dosage: '1 เม็ด',
        schedule: 'วันละ 1 ครั้ง ก่อนนอน',
      },
      {
        id: 'm-8',
        name: 'Paracetamol 500 mg',
        dosage: '1 เม็ด เมื่อปวดข้อเข่า',
        schedule: 'ทุก 6 ชั่วโมง ไม่เกิน 4 เม็ด/วัน',
      },
    ],
    visits: [
      {
        id: 'v-201',
        date: '20 ธ.ค. 2569',
        clinician: 'ภก.กิตติพงศ์ วงศ์สุวรรณ',
        sbp: 146,
        dbp: 88,
        dtx: 268,
        inr: null,
        adherence: 75,
        drps: ['ใช้ยาผิดเทคนิค', 'ยาสมุนไพร/ยาชุด'],
        soap: 'S: ผู้ป่วยปวดข้อเข่าจึงซื้อยาชุดจากร้านชำทานมา 1 สัปดาห์\nO: DTX 268 mg/dL, BP 146/88 mmHg พบก้อนแข็งบริเวณหน้าท้องด้านขวาจากการฉีดอินซูลินซ้ำ\nA: ระดับน้ำตาลสูงจากยาสเตียรอยด์แอบแฝงในยาชุดและการดูดซึมอินซูลินลดลง\nP: เก็บยาชุดให้หยุดทานทันที สอนแผนผังหมุนตำแหน่งฉีดอินซูลิน',
        summary:
          'DTX 268 mg/dL พบยาชุดแก้ปวดข้อจากร้านชำ และฉีดอินซูลินซ้ำจุดเดิม แนะนำหมุนตำแหน่งฉีดและหยุดยาชุด',
        resolved: false,
      },
    ],
  },
  {
    hn: '6209114',
    name: 'นายวิชัย มั่นคง',
    age: 59,
    avatar: '/src/assets/images/patient_wichai_1798042698187.jpg',
    risks: ['Palliative', 'High-Alert Drugs'],
    allergy: 'Tramadol (คลื่นไส้อาเจียนรุนแรง)',
    hasAllergy: true,
    conditions: 'มะเร็งปอดระยะลุกลาม (Palliative Care), COPD',
    coverage: 'สิทธิประกันสังคม',
    caregiver: 'นางวิไล มั่นคง (ภรรยา) • 084-610-3382',
    address: 'ต.แม่เหียะ อ.เมือง จ.เชียงใหม่',
    coords: '18.7740,98.9910',
    lastVisit: '15 ธ.ค. 2569',
    lastSummary:
      'Pain score 3/10 คุมอาการปวดได้ดี ภรรยาตวง Morphine syrup ถูกต้อง พ่นยาผ่าน Spacer ได้ดี',
    teamComments: [
      {
        id: 'tc-4',
        author: 'ทีม Palliative Care',
        role: 'สหวิชาชีพประคับประคอง',
        timestamp: '15 ธ.ค. 11:20',
        message: 'คงแผนการดูแลประคับประคองที่บ้าน นัดเยี่ยมซ้ำอีก 2 สัปดาห์',
      },
    ],
    medications: [
      {
        id: 'm-9',
        name: 'Morphine syrup (10 mg/5 mL)',
        dosage: '2.5 mL (5 mg)',
        schedule: 'ทุก 4 ชั่วโมง และเสริมเมื่อปวด (Breakthrough)',
        highAlert: true,
        note: 'คู่กับยาระบาย Senna เพื่อป้องกันท้องผูก',
      },
      {
        id: 'm-10',
        name: 'Budesonide/Formoterol inhaler',
        dosage: '2 puffs ผ่าน Spacer',
        schedule: 'วันละ 2 ครั้ง เช้า–เย็น (บ้วนปากหลังพ่น)',
      },
      {
        id: 'm-11',
        name: 'Senna 7.5 mg',
        dosage: '2 เม็ด',
        schedule: 'วันละ 1 ครั้ง ก่อนนอน',
      },
    ],
    visits: [
      {
        id: 'v-301',
        date: '15 ธ.ค. 2569',
        clinician: 'ภก.กิตติพงศ์ วงศ์สุวรรณ',
        sbp: 118,
        dbp: 76,
        dtx: 112,
        inr: null,
        adherence: 96,
        drps: [],
        soap: 'S: ผู้ป่วยพักผ่อนได้มากขึ้น อาการเหนื่อยลดลง Pain score 3/10\nO: BP 118/76 mmHg, ภรรยาตวง Morphine syrup ด้วยกระบอกฉีดยาถูกต้อง เทคนิคพ่นยาผ่าน Spacer ถูกต้อง\nA: การจัดการอาการปวดและโรคปอดอุดกั้นเรื้อรังเหมาะสม\nP: คงแผนการดูแลเดิม ตรวจนับสต็อก Morphine สำรองเพียงพอ 2 สัปดาห์',
        summary:
          'Pain score 3/10 คุมอาการปวดได้ดี ภรรยาตวง Morphine syrup ถูกต้อง พ่นยาผ่าน Spacer ได้ดี',
        resolved: true,
      },
    ],
  },
];

// Baseline monthly stats from Stitch design (before any newly added session visits)
export const BASELINE_MONTHLY_STATS = {
  visitsThisMonth: 38,
  drpsFound: 24,
  resolvedCount: 21, // 21/24 = 87.5%
  drpBreakdown: {
    'Non-adherence': 8,
    'ADR': 5,
    'Drug Interaction': 3,
    'ใช้ยาผิดเทคนิค': 4,
    'ยาสมุนไพร/ยาชุด': 4,
  } as Record<string, number>,
};

export const THAI_MONTHS_SHORT = [
  'ม.ค.',
  'ก.พ.',
  'มี.ค.',
  'เม.ย.',
  'พ.ค.',
  'มิ.ย.',
  'ก.ค.',
  'ส.ค.',
  'ก.ย.',
  'ต.ค.',
  'พ.ย.',
  'ธ.ค.',
];

export function formatThaiDate(date: Date = new Date()): string {
  const day = date.getDate();
  const month = THAI_MONTHS_SHORT[date.getMonth()];
  const buddhistYear = date.getFullYear() + 543;
  return `${day} ${month} ${buddhistYear}`;
}

export function formatThaiTimestamp(date: Date = new Date()): string {
  const day = date.getDate();
  const month = THAI_MONTHS_SHORT[date.getMonth()];
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${hh}:${mm}`;
}

export function computeRedFlagReason(params: {
  inr?: number | null;
  dtx?: number | null;
  sbp?: number | null;
}): string | undefined {
  const flags: string[] = [];
  if (typeof params.inr === 'number' && !Number.isNaN(params.inr) && (params.inr >= 3.1 || params.inr < 1.8)) {
    flags.push(`INR ${params.inr}`);
  }
  if (typeof params.dtx === 'number' && !Number.isNaN(params.dtx) && (params.dtx >= 250 || params.dtx < 70)) {
    flags.push(`DTX ${params.dtx}`);
  }
  if (typeof params.sbp === 'number' && !Number.isNaN(params.sbp) && params.sbp >= 180) {
    flags.push(`BP ${params.sbp}`);
  }
  return flags.length > 0 ? flags.join(', ') : undefined;
}
