/// <reference path="../pb_data/types.d.ts" />

migrate((app) => {
    // 1. Ask PocketBase for the current settings
    let settings = app.settings();
    
    // 2. Tell PocketBase to turn the rate limiter OFF
    settings.rateLimits.enabled = false;
    
    // 3. Erase any existing rules so nothing can trigger a 429 error
    settings.rateLimits.rules = [];
    
    // 4. Save these changes permanently into the database
    app.save(settings);
}, (app) => {
    // This is the "down" migration, which runs if you ever need to undo this
    let settings = app.settings();
    settings.rateLimits.enabled = true;
    app.save(settings);
});
