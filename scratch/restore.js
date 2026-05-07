const { Project, SyntaxKind } = require('ts-morph');

const project = new Project();
const sourceFile = project.addSourceFileAtPath('src/config/services.ts');

const servicesArray = sourceFile.getVariableDeclaration('services').getInitializerIfKindOrThrow(SyntaxKind.ArrayLiteralExpression);
const elements = servicesArray.getElements();
const elementTexts = elements.map(e => e.getText());

const desiredOrder = [
  2, // Meditation
  1, // One on One
  0, // Auto-Writing
  4, // Business
  3, // Home
  6, // Mantra Healing
  7, // Mantra Water
  8, // Negative Energy
  9, // Deep Energy
  10, // Negative Influence
  11, // Children Memory
  5  // Pregnant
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
console.log('Restored successfully.');
