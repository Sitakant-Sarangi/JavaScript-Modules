import { add, subtract, multiply } from './mathModule.js';

import { toUpperCase, toLowerCase } from './stringModule.js';
 

import { addAndLogUpper } from './mathModule.js';

console.log('Add: ', add(5, 3)); 
console.log('Subtract: ', subtract(5, 3)); 
console.log('Multiply:', multiply(4, 5));
console.log('Uppercase: ', toUpperCase('Hello')); 
console.log('Lowercase: ', toLowerCase('hello')); 


import { findMax } from './arrayModule.js';
import { multiply } from './mathModule.js';
import { toUpperCase } from './stringModule.js';

import { findMax, reverseArray } from './arrayModule.js';


console.log('Max: ', findMax([1, 2, 3, 4, 5])); 
console.log('Reversed: ', reverseArray([1, 2, 3])); 

import { addAndLogUpper } from './mathModule.js';
 
addAndLogUpper(10, 20);

const Numbers = [1, 2, 3, 4, 5, 10, 20, 30];
const Factor = 2;
const maxNum = findMax(Numbers);
const multiplied = multiply(maxNum, Factor);

const finalOutput = toUpperCase(multiplied)


 


