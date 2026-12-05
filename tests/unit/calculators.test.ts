import { describe, expect, it } from 'vitest';
import { calculatorById } from '@/data/calculators';
import type { CalcValues } from '@/types';

const run = (id: string, v: CalcValues) => calculatorById[id].compute(v);

describe('calculators', () => {
  it('HEART: incomplete → null; bands', () => {
    expect(run('heart', { history: 2 })).toBeNull();
    expect(run('heart', { history: 0, ecg: 0, age: 0, risk: 0, trop: 0 })).toMatchObject({ value: '0', tone: 'success' });
    expect(run('heart', { history: 1, ecg: 1, age: 1, risk: 1, trop: 0 })).toMatchObject({ value: '4', tone: 'warning' });
    expect(run('heart', { history: 2, ecg: 2, age: 2, risk: 2, trop: 2 })).toMatchObject({ value: '10', tone: 'danger' });
  });

  it('CHA2DS2-VASc vs VA', () => {
    const r = run('cha2ds2', { age: 2, htn: true, female: true });
    expect(r?.value).toBe('VASc 4 · VA 3');
    expect(r?.tone).toBe('danger');
    expect(run('cha2ds2', { age: 0, female: true })).toMatchObject({ value: 'VASc 1 · VA 0', tone: 'success' });
  });

  it('ADD-RS', () => {
    expect(run('addrs', { pain: true, exam: true })).toMatchObject({ value: '2', tone: 'danger' });
    expect(run('addrs', {})).toMatchObject({ value: '0', tone: 'success' });
  });

  it('Wells PE two-tier', () => {
    expect(run('wells-pe', { dvt: true, hr: true })?.band).toBe('PE likely');
    expect(run('wells-pe', { hr: true, hemo: true })?.band).toBe('PE unlikely');
    expect(run('wells-pe', { dvt: true, likely: true, hr: true })?.value).toBe('7.5');
  });

  it('PERC', () => {
    expect(run('perc', {})?.value).toBe('PERC negative');
    expect(run('perc', { age: true, hr: true })?.value).toBe('2 criteria positive');
  });

  it('age-adjusted D-dimer', () => {
    expect(run('ddimer-age', { age: 72, dd: 640 })).toMatchObject({ value: 'Cutoff 720 ng/mL', tone: 'success' });
    expect(run('ddimer-age', { age: 40, dd: 600 })).toMatchObject({ value: 'Cutoff 500 ng/mL', tone: 'warning' });
    expect(run('ddimer-age', { age: 50, dd: 499 })?.tone).toBe('success');
  });

  it('CURB-65', () => {
    expect(run('curb65', { c: true, u: true, a: true })?.tone).toBe('danger');
    expect(run('curb65', { a: true })?.tone).toBe('success');
  });

  it('Glasgow-Blatchford', () => {
    expect(run('gbs', { bun: 25, hb: 11, sex: 0, sbp: 95, melena: true })?.value).toBe('9');
    expect(run('gbs', { bun: 10, hb: 14, sex: 0, sbp: 130 })).toMatchObject({ value: '0', tone: 'success' });
    expect(run('gbs', { bun: 10, hb: 11, sex: 1, sbp: 130 })?.value).toBe('1');
    expect(run('gbs', { bun: 80, hb: 8, sex: 1, sbp: 80, hr: true, melena: true, syncope: true, liver: true, hf: true })?.value).toBe('23');
  });

  it('shock index', () => {
    expect(run('shock-index', { hr: 118, sbp: 104 })).toMatchObject({ value: '1.13', tone: 'danger' });
    expect(run('shock-index', { hr: 70, sbp: 120 })?.tone).toBe('success');
    expect(run('shock-index', { hr: 70, sbp: 0 })).toBeNull();
  });

  it('anion gap and delta ratio', () => {
    expect(run('anion-gap', { na: 131, cl: 97, hco3: 6 })?.value).toBe('28');
    const r = run('anion-gap', { na: 131, cl: 97, hco3: 6, alb: 2 });
    expect(r?.value).toBe('28 (corr 33)');
    expect(r?.detail).toMatch(/Delta ratio 1\.17: pure anion-gap acidosis/);
    expect(run('anion-gap', { na: 140, cl: 110, hco3: 22 })?.tone).toBe('success');
  });

  it('corrected sodium + effective osmolality', () => {
    const r = run('corrected-na', { na: 131, glu: 900 });
    expect(r?.value).toBe('144–150 mEq/L');
    expect(r?.band).toBe('Effective osmolality 312 mOsm/kg');
    expect(r?.tone).toBe('danger');
  });

  it('Canadian Syncope Risk Score', () => {
    expect(run('csrs', { vv: true, dx: 1 })).toMatchObject({ value: '-3', tone: 'success' });
    expect(run('csrs', { heart: true, trop: true, qtc: true, dx: 2 })).toMatchObject({ value: '7', tone: 'danger' });
    expect(run('csrs', { heart: true })).toBeNull();
  });

  it('Wells DVT', () => {
    expect(run('wells-dvt', { cancer: true, calf: true })?.band).toBe('DVT likely');
    expect(run('wells-dvt', { cancer: true, calf: true, alt: true })?.band).toBe('DVT unlikely');
  });

  it('MASCC', () => {
    expect(run('mascc', { burden: 0, bp: true, copd: true, tumor: true, dehyd: true, outpt: true, age: true })).toMatchObject({ value: '26', tone: 'success' });
    expect(run('mascc', { burden: 2, bp: true })?.tone).toBe('danger');
  });

  it('GCS', () => {
    expect(run('gcs', { eye: 1, verbal: 1, motor: 0 })).toMatchObject({ value: '13', tone: 'success' });
    expect(run('gcs', { eye: 3, verbal: 4, motor: 5 })).toMatchObject({ value: '3', tone: 'danger' });
  });
});
