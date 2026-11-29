/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
    try {
        // 1. Use the official app object to get settings
        let settings = app.settings();
        
        // 2. Turn off rate limits and clear all rules
        settings.rateLimits.enabled = false;
        settings.rateLimits.rules = [];
        
        // 3. Save the changes
        app.save(settings);
    } catch (err) {
        // This ensures that if anything fails, the server logs the error but continues to run
        console.error("Failed to disable rate limits:", err);
    }
}, (app) => {
    // Rollback (optional)
    try {
        let settings = app.settings();
        settings.rateLimits.enabled = true;
        app.save(settings);
    } catch (err) {
        console.error("Failed to rollback rate limits:", err);
    }
});
