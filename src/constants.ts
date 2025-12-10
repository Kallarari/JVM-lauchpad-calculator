// src/constants.ts

export const INITIAL_RESULT = '0';
export const ERROR_MESSAGE = 'Error';

export const BUTTONS: string[] = [
  'C', '(', ')', '/', 
  '7', '8', '9', '*', 
  '4', '5', '6', '-', 
  '1', '2', '3', '+', 
  '0', '.', '=', 
];

export const OPERATORS: string[] = ['+', '-', '*', '/'];
export const NON_DIGIT_INPUTS: string[] = [...OPERATORS, '.', '(', ')'];