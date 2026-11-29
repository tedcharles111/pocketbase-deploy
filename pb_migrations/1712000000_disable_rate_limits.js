/// <reference path="../pb_data/types.d.ts" />

migrate((db) => {
    // In PB v0.22, we must require the Dao constructor
    const { Dao } = require(`${__hooks}/../pb_data/types.js`);
    
    // We can also just use the global $app in a migration for v0.22 if we use the right syntax.
    // But the safest v0.22 way is:
    let dao = new Dao(db);
    let settings = dao.findSettings();
    
    settings.rateLimits.enabled = false;
    settings.rateLimits.rules = [];
    
    dao.saveSettings(settings);
}, (db) => {
    let dao = new Dao(db);
    let settings = dao.findSettings();
    settings.rateLimits.enabled = true;
    dao.saveSettings(settings);
});
