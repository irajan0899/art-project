import fs from 'fs/promises';
import path from 'path';
import mongoose from 'mongoose';
import { connectDB } from '../src/config/db.js';
import Artwork from '../src/models/Artwork.js';
import Collection from '../src/models/Collection.js';
import Exhibition from '../src/models/Exhibition.js';
import Enquiry from '../src/models/Enquiry.js';
import SiteContent from '../src/models/SiteContent.js';
import Order from '../src/models/Order.js';

async function backup() {
  await connectDB();

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupDir = path.resolve(process.cwd(), 'backups', timestamp);
  await fs.mkdir(backupDir, { recursive: true });

  const collections = {
    artworks: Artwork,
    collections: Collection,
    exhibitions: Exhibition,
    enquiries: Enquiry,
    site_content: SiteContent,
    orders: Order,
  };

  for (const [name, Model] of Object.entries(collections)) {
    const docs = await Model.find().lean();
    await fs.writeFile(path.join(backupDir, `${name}.json`), JSON.stringify(docs, null, 2));
    console.log(`Backed up ${name}: ${docs.length} document(s)`);
  }

  await mongoose.disconnect();
  console.log(`Backup saved to ${backupDir}`);
}

backup().catch((err) => {
  console.error('Backup failed:', err);
  process.exit(1);
});
