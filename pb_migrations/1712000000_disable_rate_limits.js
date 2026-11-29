/// <reference path="../pb_data/types.d.ts" />

migrate((db) => {
    // 1. Create a database manager (Dao) using the migration's connection
    const dao = new Dao(db);
    
    // 2. Fetch the current settings
    const settings = dao.findSettings();
    
    // 3. Turn off rate limits
    settings.rateLimits.enabled = false;
    
    // 4. Clear all rules
    settings.rateLimits.rules = [];
    
    // 5. Save permanently
    dao.saveSettings(settings);
}, (db) => {
    // Rollback (just in case)
    const dao = new Dao(db);
    const settings = dao.findSettings();
    settings.rateLimits.enabled = true;
    dao.saveSettings(settings);
});
