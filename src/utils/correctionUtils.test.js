import { describe, it, expect } from 'vitest';
import {
  cleanInvalidSymbols,
  sanitizeString,
  expandOrgNameForCheck,
  cleanInput,
  LOCATION_TYPO_DICT,
} from './correctionUtils';

describe('correctionUtils', () => {
  it('converts specific full names to abbreviations in sanitizeString', () => {
    expect(sanitizeString('องค์การบริหารส่วนตำบลบางพลี')).toBe('อบต.บางพลี');
    expect(sanitizeString('สถานีตำรวจภูธรเมืองเชียงใหม่')).toBe('สภ.เมืองเชียงใหม่');
    expect(sanitizeString('สถานีตำรวจนครบาลทองหล่อ')).toBe('สน.ทองหล่อ');
    expect(sanitizeString('กรมป้องกันและบรรเทาสาธารณภัย')).toBe('ปภ.');
  });

  it('does not expand ABBREV_TO_FULL_DICT in sanitizeString, only in expandOrgNameForCheck', () => {
    expect(sanitizeString('สตม.ทดสอบ')).toBe('สตม.ทดสอบ');
    expect(sanitizeString('สำนักงานตม.')).toBe('สำนักงานตม.');
    expect(expandOrgNameForCheck('สำนักงานตม.')).toBe('สำนักงานตรวจคนเข้าเมือง');
  });

  it('cleans repeated Thai vowels, tone marks, and invisible symbols', () => {
    expect(cleanInvalidSymbols('กุุุุุุ')).toBe('กุ');
    expect(cleanInvalidSymbols('กีีีีี')).toBe('กี');
    expect(cleanInvalidSymbols('กี่่่่่่')).toBe('กี่');
    expect(cleanInvalidSymbols('เเเ')).toBe('แ');
    expect(cleanInvalidSymbols('สำนักงาน\u200Bทดสอบ')).toBe('สำนักงานทดสอบ');
  });

  it('cleans province/amphoe/tambon inputs and includes exact location typos', () => {
    expect(cleanInput('จ. กทม.', 'province')).toBe('กรุงเทพมหานคร');
    expect(cleanInput('อ.สุไหงโกลก', 'amphoe')).toBe('สุไหงโก-ลก');
    expect(LOCATION_TYPO_DICT['สนามชัย'].district).toBe('สนามชัยเขต');
    expect(LOCATION_TYPO_DICT['สาม'].subdistrict).toBe('สามตำบล');
  });
});
