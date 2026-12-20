import { Problem } from './types';
import { SHEET_1_PROBLEMS } from './sheet1';
import { SHEET_2_PROBLEMS } from './sheet2';
import { SHEET_3_PROBLEMS } from './sheet3';
import { SHEET_4_PROBLEMS } from './sheet4';
import { SHEET_5_PROBLEMS } from './sheet5';
import { SHEET_6_PROBLEMS } from './sheet6';

export const ALL_PROBLEMS: Problem[] = [
  ...SHEET_1_PROBLEMS,
  ...SHEET_2_PROBLEMS,
  ...SHEET_3_PROBLEMS,
  ...SHEET_4_PROBLEMS,
  ...SHEET_5_PROBLEMS,
  ...SHEET_6_PROBLEMS,
];
