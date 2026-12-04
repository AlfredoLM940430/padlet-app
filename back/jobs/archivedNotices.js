const cron = require('node-cron');
const Notice = require('../models/Notice');

async function archivedNotices() {
    const now = new Date();
    const result = await Notice.updateMany(
        { archived: false, expires: { $lte: now } },
        { $set: { archived: true } }
    );
    console.log(`[Cron] Avisos archivados: ${result.modifiedCount}`);
}

function startArchiveNoticesJob() {
    cron.schedule(
        '0 * * * *',
        async () => {
            try {
                await archivedNotices();
            } catch (err) {
                console.error('[Cron] Error archivando avisos:', err);
            }
        },
        {
            timezone: 'America/Mexico_City',
            noOverlap: true
        }
    );
}

module.exports = { startArchiveNoticesJob, archivedNotices };