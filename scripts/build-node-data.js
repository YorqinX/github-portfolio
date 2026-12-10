// Runs with Node.js before every build and writes the data for the Node.js page.
const fs = require('fs/promises');
const path = require('path');

const gradeFor = (avg) => {
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
};

async function main() {
  const text = await fs.readFile(path.join(__dirname, 'students.json'), 'utf8');
  const students = JSON.parse(text).map(({ name, scores }) => {
    const average = scores.reduce((sum, s) => sum + s, 0) / scores.length;
    return { name, average: Number(average.toFixed(2)), grade: gradeFor(average) };
  });

  const data = { nodeVersion: process.version, builtAt: new Date().toISOString(), students };
  await fs.writeFile(path.join(__dirname, '../src/nodeData.json'), `${JSON.stringify(data, null, 2)}\n`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
