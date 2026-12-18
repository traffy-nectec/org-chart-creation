// ============================================================================
// ศูนย์รวมกฎการแก้ไข/ทำความสะอาดข้อมูล (Correction & Sanitization Rules)
// แก้ไขเพิ่มเติมพจนานุกรมคำย่อ, คำผิด, สัญลักษณ์แปลกๆ และ cleanInput ได้ในไฟล์นี้ไฟล์เดียว
// ============================================================================

/**
 * 1. พจนานุกรมแปลงคำจากตัวเต็มเป็นตัวย่อทันที (เพราะในฐานข้อมูลเก็บชื่อหน่วยงานเป็นตัวย่อ)
 */
export const FULL_TO_ABBREV_DICT = {
  'องค์การบริหารส่วนตำบล': 'อบต.',
  'สถานีตำรวจภูธร': 'สภ.',
  'สถานีตำรวจนครบาล': 'สน.',
  'กรมป้องกันและบรรเทาสาธารณภัย': 'ปภ.',
};

/**
 * 2. พจนานุกรมแปลงคำจากตัวย่อเป็นตัวเต็ม (ใช้เฉพาะตอนเช็คชื่อหน่วยงานซ้ำเท่านั้น ไม่แก้ไขชื่อจริง)
 */
export const ABBREV_TO_FULL_DICT = {
  'อ.': 'อำเภอ',
  'ทน.': 'เทศบาลนคร',
  'ทม.': 'เทศบาลเมือง',
  'ทต.': 'เทศบาลตำบล',
  'รพ.สต.': 'โรงพยาบาลส่งเสริมสุขภาพตำบล',
  'รร.': 'โรงเรียน',
  'สนง.': 'สำนักงาน',
  'กทม.': 'กรุงเทพมหานคร',
  'ผอ.': 'ผู้อำนวยการ',
  'บก.': 'กองบังคับการ',
  'จว.': 'จังหวัด',
  'ตม.': 'ตรวจคนเข้าเมือง',
};

/**
 * 3. รายการ/รูปแบบอักขระแปลกๆ และค่าที่ถือว่าเป็นค่าว่าง
 */
export const REMOVED_PHRASES = ['บัญชีทางการ'];
export const NULL_LIKE_STRINGS = new Set(['NULL', 'N/A', '-', 'ไม่มี', 'NONE']);
// อนุญาตเฉพาะภาษาไทย, อังกฤษ, ตัวเลข, ช่องว่าง และเครื่องหมาย - _ / \ ( ) [ ] . ,
export const DISALLOWED_SYMBOL_REGEX = /[^\u0E00-\u0E7FA-Za-z0-9\s\-_/\\()[\].,]/g;
// สระและวรรณยุกต์ภาษาไทยที่ห้ามพิมพ์ซ้ำติดกัน (เช่น กุุุ, กีีี, กี่่่)
// eslint-disable-next-line no-misleading-character-class
export const REPEATED_THAI_MARK_REGEX = /([\u0E30-\u0E3A\u0E41-\u0E45\u0E47-\u0E4E])\1+/g;

/**
 * 4. พจนานุกรมชื่อตำบล/อำเภอที่มักพิมพ์ผิด (จับคู่แบบ Exact Text)
 */
export const LOCATION_TYPO_DICT = {
  // Existing
  'อรุณอัมรินทร์': { province: 'กรุงเทพมหานคร', district: 'บางกอกน้อย', subdistrict: 'อรุณอมรินทร์', postalCode: '10700' },
  'ไผ่จำศิล': { province: 'อ่างทอง', district: 'วิเศษชัยชาญ', subdistrict: 'ไผ่จำศีล', postalCode: '14110' },
  'ห้วยขะยุง': { province: 'อุบลราชธานี', district: 'วารินชำราบ', subdistrict: 'ห้วยขะยูง', postalCode: '34310' },
  'ห้วยยะยูง': { province: 'อุบลราชธานี', district: 'วารินชำราบ', subdistrict: 'ห้วยขะยูง', postalCode: '34310' },
  'บ้านจันทร์': { province: 'อุดรธานี', district: 'บ้านดุง', subdistrict: 'บ้านจันทน์', postalCode: '41190' },
  // New from MOE.xlsx analysis
  'โพธิไพศาล': { province: 'สกลนคร', district: 'กุสุมาลย์', subdistrict: 'โพธิ์ไพศาล', postalCode: '47210' },
  'อุใดเจริญ': { province: 'สตูล', district: 'ควนกาหลง', subdistrict: 'อุไดเจริญ', postalCode: '91130' },
  'บ่อสวก': { province: 'น่าน', district: 'เมืองน่าน', subdistrict: 'สวก', postalCode: '55000' },
  'ปอพาน': { province: 'ร้อยเอ็ด', district: 'เมืองร้อยเอ็ด', subdistrict: 'ปอภาร', postalCode: '45000' },
  'ปอภาร (ปอพาน)': { province: 'ร้อยเอ็ด', district: 'เมืองร้อยเอ็ด', subdistrict: 'ปอภาร', postalCode: '45000' },
  'ทุ่งปี๊': { province: 'เชียงใหม่', district: 'แม่วาง', subdistrict: 'ทุ่งปี้', postalCode: '50360' },
  'วังหงส์': { province: 'แพร่', district: 'เมืองแพร่', subdistrict: 'วังหงษ์', postalCode: '54000' },
  // Added from user CSV (exact text)
  'สาม': { province: 'นครศรีธรรมราช', district: 'จุฬาภรณ์', subdistrict: 'สามตำบล', postalCode: '' },
  'เทศบาลนครอุบลราชธานี': { province: 'อุบลราชธานี', district: 'เมืองอุบลราชธานี', subdistrict: 'ในเมือง', postalCode: '' },
  'คลองกระแซง': { province: 'เพชรบุรี', district: 'เมืองเพชรบุรี', subdistrict: 'คลองกระแชง', postalCode: '' },
  'วัดราชบพิตร': { province: 'กรุงเทพมหานคร', district: 'พระนคร', subdistrict: 'วัดราชบพิธ', postalCode: '' },
  'MueangRanongDistrict': { province: 'ระนอง', district: 'เมืองระนอง', subdistrict: 'เขานิเวศน์', postalCode: '' },
  'ดอนหัวฬอ': { province: 'ชลบุรี', district: 'เมืองชลบุรี', subdistrict: 'ดอนหัวฬ่อ', postalCode: '' },
  'สนามชัย': { province: 'ฉะเชิงเทรา', district: 'สนามชัยเขต', subdistrict: '', postalCode: '' },
  'ป้อมปราบศัตรูพ่า': { province: 'กรุงเทพมหานคร', district: 'ป้อมปราบศัตรูพ่าย', subdistrict: '', postalCode: '' },
  'ปทุมรัตน์': { province: 'ร้อยเอ็ด', district: 'ปทุมรัตต์', subdistrict: '', postalCode: '' },
  'ยางซ้าย': { province: 'อ่างทอง', district: 'โพธิ์ทอง', subdistrict: 'ยางช้าย', postalCode: '' },
  'วัดกัลยา': { province: 'กรุงเทพมหานคร', district: 'ธนบุรี', subdistrict: 'วัดกัลยาณ์', postalCode: '' },
  'วัดบวรนิเวศ': { province: 'กรุงเทพมหานคร', district: 'พระนคร', subdistrict: 'บวรนิเวศ', postalCode: '' },
  'ตะเนาะแมเราะ': { province: 'ยะลา', district: 'เบตง', subdistrict: 'ตาเนาะแมเราะ', postalCode: '' },
  'ปิล็อก': { province: 'กาญจนบุรี', district: 'ทองผาภูมิ', subdistrict: 'ปิล๊อก', postalCode: '' },
  'ท่าพญา': { province: 'นครศรีธรรมราช', district: 'ปากพนัง', subdistrict: 'ท่าพยา', postalCode: '' },
  'บ้านคุ้งตะเภา': { province: 'อุตรดิตถ์', district: 'เมืองอุตรดิตถ์', subdistrict: 'คุ้งตะเภา', postalCode: '' },
  'จักรวรรดิ์': { province: 'กรุงเทพมหานคร', district: 'สัมพันธวงศ์', subdistrict: 'จักรวรรดิ', postalCode: '' },
};

const FULL_TO_ABBREV_ENTRIES = Object.entries(FULL_TO_ABBREV_DICT).sort(
  (a, b) => b[0].length - a[0].length
);

const ABBREV_TO_FULL_ENTRIES = Object.entries(ABBREV_TO_FULL_DICT).sort(
  (a, b) => b[0].length - a[0].length
);

/**
 * ทำความสะอาดอักขระที่ไม่ถูกต้อง สระพิมพ์ซ้ำ และช่องว่างส่วนเกิน
 */
export const cleanInvalidSymbols = (str) => {
  if (!str) return '';
  let cleaned = String(str);

  // 1. Fix repeated 'เ' (2 or more) -> 'แ'
  cleaned = cleaned.replace(/เ{2,}/g, 'แ');

  // Fix 'ํา' (Nikhahit + Sara Aa) -> 'ำ' (Sara Am)
  cleaned = cleaned.replace(/\u0E4D\u0E32/g, '\u0E33');

  for (const phrase of REMOVED_PHRASES) {
    cleaned = cleaned.replaceAll(phrase, '');
  }

  // 2. Remove consecutive repeated Thai vowels / tone marks (typos)
  cleaned = cleaned.replace(REPEATED_THAI_MARK_REGEX, '$1');

  // 3. Remove unwanted special characters
  cleaned = cleaned.replace(DISALLOWED_SYMBOL_REGEX, '');

  // 4. Normalize spacing and parentheses
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  cleaned = cleaned.replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').replace(/\(\)/g, '');
  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  if (NULL_LIKE_STRINGS.has(cleaned.toUpperCase())) {
    return '';
  }

  return cleaned;
};

/**
 * ทำความสะอาดชื่อหน่วยงานและแปลงตัวเต็มเป็นตัวย่อตาม FULL_TO_ABBREV_DICT
 */
export const sanitizeString = (str) => {
  let cleaned = cleanInvalidSymbols(str);
  if (!cleaned) return '';

  for (const [fullWord, abbrev] of FULL_TO_ABBREV_ENTRIES) {
    if (cleaned.includes(fullWord)) {
      cleaned = cleaned.replaceAll(fullWord, abbrev);
    }
  }

  return cleaned.replace(/\s+/g, ' ').trim();
};

/**
 * ขยายตัวย่อและ alias เพื่อใช้เช็คชื่อซ้ำ / ค้นหาความคล้ายคลึงเท่านั้น (ไม่แก้ชื่อจริง)
 */
export const expandOrgNameForCheck = (str, orgNameAliases = []) => {
  let cleaned = sanitizeString(str);
  if (!cleaned) return '';

  for (const alias of orgNameAliases) {
    if (cleaned.includes(alias.search_text)) {
      cleaned = cleaned.replaceAll(alias.search_text, alias.replace_text);
    }
  }

  for (const [abbrev, fullWord] of ABBREV_TO_FULL_ENTRIES) {
    if (abbrev.endsWith('.')) {
      const escaped = abbrev.replace(/\./g, '\\.');
      const regex = new RegExp(escaped, 'g');
      if (regex.test(cleaned)) {
        cleaned = cleaned.replace(regex, fullWord);
      }
    } else {
      const regex = new RegExp(abbrev, 'g');
      if (regex.test(cleaned)) {
        cleaned = cleaned.replace(regex, fullWord);
      }
    }
  }

  return cleaned.replace(/\s+/g, ' ').trim();
};

/**
 * ทำความสะอาดและแก้ไขคำผิดมาตรฐานสำหรับข้อมูลที่อยู่ (จังหวัด / อำเภอ / ตำบล)
 */
export const cleanInput = (val, type) => {
  if (val === undefined || val === null || val === 'undefined' || val === 'null') return '';
  let cleaned = String(val).trim();
  if (cleaned.toLowerCase() === 'undefined' || cleaned.toLowerCase() === 'null') return '';
  if (type === 'province') {
    if (cleaned.startsWith('จ.')) cleaned = cleaned.substring(2).trim();
    if (cleaned.startsWith('จังหวัด')) cleaned = cleaned.substring(7).trim();
    if (cleaned === 'กทม' || cleaned === 'กทม.') cleaned = 'กรุงเทพมหานคร';
    if (cleaned === 'กรุงเทพ') cleaned = 'กรุงเทพมหานคร';
    if (cleaned === 'อยุธยา') cleaned = 'พระนครศรีอยุธยา';
    if (cleaned === 'โคราช') cleaned = 'นครราชสีมา';
  } else if (type === 'amphoe') {
    if (cleaned.startsWith('อ.')) cleaned = cleaned.substring(2).trim();
    if (cleaned.startsWith('อำเภอ')) cleaned = cleaned.substring(5).trim();
    if (cleaned.startsWith('เขต')) cleaned = cleaned.substring(3).trim();
    if (cleaned === 'สุไหงโกลก') cleaned = 'สุไหงโก-ลก';
  } else if (type === 'tambon') {
    if (cleaned.startsWith('ต.')) cleaned = cleaned.substring(2).trim();
    if (cleaned.startsWith('ตำบล')) cleaned = cleaned.substring(4).trim();
    if (cleaned.startsWith('แขวง')) cleaned = cleaned.substring(4).trim();
    if (cleaned === 'สุไหงโกลก') cleaned = 'สุไหงโก-ลก';

    // Correction mappings for typos found in Excel imports
    if (cleaned === 'ไผ่จำศิล') cleaned = 'ไผ่จำศีล';
    if (cleaned === 'ปากน้ำกระแส') cleaned = 'ปากน้ำประแส';
    if (cleaned === 'ตระการ') cleaned = 'ตระการพืชผล';
    if (cleaned.includes('ปอภาร')) cleaned = 'ปอภาร';
    if (cleaned === 'วัดไทรย์') cleaned = 'วัดไทร';
  }
  return cleaned;
};
