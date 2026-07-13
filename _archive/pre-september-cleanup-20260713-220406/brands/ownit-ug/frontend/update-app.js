const fs = require('fs');
const path = './src/App.tsx';
let content = fs.readFileSync(path, 'utf8');

const imports = [
  "import About from './pages/About';",
  "import AgenciesDirectory from './pages/AgenciesDirectory';",
  "import FindAgent from './pages/FindAgent';",
  "import Advertise from './pages/Advertise';",
  "import OfficeLease from './pages/lease/OfficeLease';",
  "import ShopLease from './pages/lease/ShopLease';",
  "import WarehouseLease from './pages/lease/WarehouseLease';",
  "import LandLease from './pages/lease/LandLease';",
  "import SellHome from './pages/sell/SellHome';",
  "import SellLand from './pages/sell/SellLand';",
  "import FreeValuation from './pages/sell/FreeValuation';",
  "import MarketReports from './pages/insights/MarketReports';",
  "import InvestmentGuide from './pages/insights/InvestmentGuide';",
  "import TaxGuide from './pages/insights/TaxGuide';"
];

for (const imp of imports) {
  if (!content.includes(imp)) {
    const lastImport = content.lastIndexOf('import ');
    const lineEnd = content.indexOf('\n', lastImport);
    content = content.slice(0, lineEnd+1) + imp + '\n' + content.slice(lineEnd+1);
  }
}

const newRoutes = [
  '<Route path="/about" element={<About />} />',
  '<Route path="/agencies" element={<AgenciesDirectory />} />',
  '<Route path="/find-agent" element={<FindAgent />} />',
  '<Route path="/advertise" element={<Advertise />} />',
  '<Route path="/lease/office" element={<OfficeLease />} />',
  '<Route path="/lease/shop" element={<ShopLease />} />',
  '<Route path="/lease/warehouse" element={<WarehouseLease />} />',
  '<Route path="/lease/land" element={<LandLease />} />',
  '<Route path="/sell/home" element={<SellHome />} />',
  '<Route path="/sell/land" element={<SellLand />} />',
  '<Route path="/sell/valuation" element={<FreeValuation />} />',
  '<Route path="/insights/reports" element={<MarketReports />} />',
  '<Route path="/insights/invest" element={<InvestmentGuide />} />',
  '<Route path="/insights/tax" element={<TaxGuide />} />'
];

// Find position before the catch-all route
const catchAllIndex = content.indexOf('<Route path="*" element={<Placeholder />} />');
if (catchAllIndex !== -1) {
  let insertionPoint = content.lastIndexOf('</Routes>', catchAllIndex);
  if (insertionPoint === -1) insertionPoint = catchAllIndex;
  content = content.slice(0, insertionPoint) + newRoutes.map(r => '                  ' + r + '\n').join('') + content.slice(insertionPoint);
} else {
  // fallback: insert before closing </Routes>
  content = content.replace('</Routes>', newRoutes.map(r => '                  ' + r + '\n').join('') + '                </Routes>');
}

// Add BottomNav import if not present
if (!content.includes('import { BottomNav }')) {
  content = content.replace('import MobileBottomBar', 'import { BottomNav } from "./components/layout/BottomNav";\nimport MobileBottomBar');
}

// Add BottomNav component after MobileBottomBar
if (!content.includes('<BottomNav />')) {
  content = content.replace('</MobileBottomBar>', '</MobileBottomBar>\n            <BottomNav />');
}

fs.writeFileSync(path, content);
console.log('✅ App.tsx updated successfully');
