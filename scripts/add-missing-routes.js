const fs = require('fs');
const path = '/x/creftys/brands/ownit-ug/frontend/src/App.tsx';

let content = fs.readFileSync(path, 'utf8');

// All paths from TopNav (unique)
const allPaths = [
  // Buy
  '/buy/residential', '/buy/commercial', '/buy/land', '/buy/farmland', '/buy/new-developments',
  '/buy/condos', '/buy/townhouses', '/buy/multi-family', '/buy/guide', '/buy/mortgage',
  // Rent
  '/rent/residential', '/rent/commercial', '/rent/short-stay', '/rent/apartments', '/rent/houses',
  '/rent/condos', '/rent/townhouses', '/rent/student', '/rent/guide', '/rent/post-property',
  '/rent/calculator', '/rent/rights',
  // Sell
  '/sell/home', '/sell/land', '/sell/commercial', '/sell/farmland', '/sell/building', '/sell/unit',
  '/sell/valuation', '/sell/guide', '/sell/pricing', '/sell/marketing', '/sell/legal',
  // Invest
  '/diaspora', '/farmland', '/invest/fractional', '/installments', '/invest/reits', '/invest/crowdfunding',
  '/invest/roi', '/invest/reports', '/invest/guide', '/invest/risk', '/invest/tax', '/invest/portfolio',
  // Find an Agent
  '/find-agent', '/trust', '/agent/profile', '/agent', '/agent/leads', '/agent/commissions',
  '/agent/training', '/agent/marketing', '/agent/guide', '/agent/certification', '/agent/legal',
  '/agent/stories',
  // Manage Rentals
  '/agent/listings', '/rental-applications', '/lease-management', '/tenant-screening', '/rent-collection',
  '/maintenance', '/reports', '/settings', '/rental-manager-guide', '/pricing-tools', '/legal-templates',
  '/faqs',
  // Advertise
  '/advertise/listing-ads', '/advertise/agent-profile', '/advertise/featured', '/advertise/email',
  '/advertise/social', '/advertise/billboards', '/advertise/seo', '/advertise/reports', '/advertise/guide',
  '/advertise/case-studies', '/advertise/pricing', '/advertise/contact',
  // Find Help
  '/help', '/help/contact', '/forum', '/guides', '/tutorials', '/webinars', '/glossary',
  // Top-level category pages (used in mobile drawer)
  '/buy', '/rent', '/sell', '/invest', '/manage-rentals', '/advertise'
];

const uniquePaths = [...new Set(allPaths)];

// Extract existing paths from App.tsx
const existingPaths = [];
const routeRegex = /<Route\s+path=["']([^"']+)["']/g;
let match;
while ((match = routeRegex.exec(content)) !== null) {
  existingPaths.push(match[1]);
}

// Find missing
const missing = uniquePaths.filter(p => !existingPaths.includes(p));
if (missing.length === 0) {
  console.log('✅ All routes already exist.');
  process.exit(0);
}

console.log(`Adding ${missing.length} new routes...`);

// Ensure PlaceholderPage is imported
if (!content.includes("import PlaceholderPage")) {
  const lastImport = content.lastIndexOf('import ');
  const afterImports = content.indexOf('\n', lastImport);
  content = content.slice(0, afterImports + 1) + "import PlaceholderPage from './components/common/PlaceholderPage';\n" + content.slice(afterImports + 1);
}

// Find closing </Routes> tag
const routesClose = content.lastIndexOf('</Routes>');
if (routesClose === -1) throw new Error('Could not find </Routes>');

// Generate new route elements
let newRoutes = '';
for (const p of missing) {
  const title = p.split('/').filter(part => part && part !== 'agent' && part !== 'invest' && part !== 'advertise')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1).replace(/-/g, ' ')).join(' ');
  newRoutes += `        <Route path="${p}" element={<PlaceholderPage title="${title}" />} />\n`;
}

// Insert before </Routes>
content = content.slice(0, routesClose) + newRoutes + content.slice(routesClose);

fs.writeFileSync(path, content);
console.log(`✅ Added ${missing.length} routes to App.tsx`);
