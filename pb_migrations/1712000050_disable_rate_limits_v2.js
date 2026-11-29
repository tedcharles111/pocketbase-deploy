/// <reference path="../pb_data/types.d.ts" />
migrate((db) => {
    const dao = new Dao(db);
    const settings = dao.findSettings();
    settings.rateLimits.enabled = false;
    settings.rateLimits.rules = [];
    dao.saveSettings(settings);
}, (db) => {
    const dao = new Dao(db);
    const settings = dao.findSettings();
    settings.rateLimits.enabled = true;
    dao.saveSettings(settings);
});
