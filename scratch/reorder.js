const { Project, SyntaxKind } = require('ts-morph');
const fs = require('fs');

const project = new Project();
const sourceFile = project.addSourceFileAtPath('src/config/services.ts');

const servicesArray = sourceFile.getVariableDeclaration('services').getInitializerIfKindOrThrow(SyntaxKind.ArrayLiteralExpression);

const elements = servicesArray.getElements();

const elementTexts = elements.map(e => e.getText());

const desiredOrder = [
  2, // Auto-Writing
  1, // One on One
  0, // Meditation
  4, // Home
  3, // Business
  11, // Pregnant
  5, // Mantra Healing
  6, // Mantra Water
  7, // Negative Energy
  8, // Deep Energy
  9, // Negative Influence
  10 // Children Memory
];

// Rebuild array string
let newArrayText = "[\n";
desiredOrder.forEach((idx, i) => {
  newArrayText += elementTexts[idx];
  if (i < desiredOrder.length - 1) {
    newArrayText += ",\n";
  }
});
newArrayText += "\n]";

servicesArray.replaceWithText(newArrayText);

sourceFile.saveSync();
console.log('Reordered successfully.');
