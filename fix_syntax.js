const fs = require('fs');
const files = [
  'app/(career-coach)/career-roadmap/_components/CareerRoadmapClient.jsx',
  'app/(career-coach)/job-tracker/_components/JobTrackerClient.jsx',
  'app/(career-coach)/linkedin-optimizer/page.jsx',
  'app/(interview-prep)/ai-mentor/_components/AiMentorClient.jsx'
];
files.forEach(f => {
  let text = fs.readFileSync(f, 'utf8');
  // Simple string replacement loop
  while (text.includes('\\`')) {
    text = text.replace('\\`', '`');
  }
  while (text.includes('\\$')) {
    text = text.replace('\\$', '$');
  }
  fs.writeFileSync(f, text);
});
console.log('Fixed syntax again');
