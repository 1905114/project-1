const { Project, SyntaxKind } = require('ts-morph');

const project = new Project();
const sourceFile = project.addSourceFileAtPath('src/config/services.ts');

const servicesArray = sourceFile.getVariableDeclaration('services').getInitializerIfKindOrThrow(SyntaxKind.ArrayLiteralExpression);
const elements = servicesArray.getElements();
const elementTexts = elements.map(e => e.getText());

const desiredOrder = [
  0, // Meditation
  1, // One on One
  2, // Auto-Writing
  3, // Business
  4, // Home
  11, // Pregnant
  6, // Mantra Water
  7, // Negative Energy
  8, // Deep Energy
  9, // Negative Influence
  10, // Children Memory
  5  // Mantra Healing
];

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
console.log('Swapped Pregnant and Mantra Healing successfully.');
