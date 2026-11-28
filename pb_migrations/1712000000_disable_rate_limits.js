/// <reference path="../pb_data/types.d.ts" />

migrate((db) => {
    // Get the global app instance settings for PB v0.22
    const settings = $app.settings();
    
    // Turn off rate limits
    settings.rateLimits.enabled = false;
    
    // Clear all rules
    settings.rateLimits.rules = [];
    
    // Save using the v0.22 DAO
    $app.dao().saveSettings(settings);
}, (db) => {
    // Rollback if ever needed
    const settings = $app.settings();
    settings.rateLimits.enabled = true;
    $app.dao().saveSettings(settings);
});
