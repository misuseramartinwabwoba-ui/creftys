import sharp from 'sharp';
sharp('src/assets/hero.png')
  .webp({ quality: 85 })
  .toFile('src/assets/hero.webp')
  .then(() => console.log('✅ hero.webp created'))
  .catch(err => console.error('❌ Conversion failed:', err));
