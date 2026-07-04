import prisma from '../config/prisma';

async function check() {
  const anomalies = await prisma.importAnomaly.findMany();
  console.log('Anomalies count:', anomalies.length);
  for (const a of anomalies) {
    console.log(`ID: ${a.id}`);
    console.log(`Status: ${a.status}`);
    console.log(`Detector: ${a.detectorName}`);
    console.log(`RowData: ${a.rowData}`);
    console.log('------------------------------');
  }
}

check().catch(console.error);
