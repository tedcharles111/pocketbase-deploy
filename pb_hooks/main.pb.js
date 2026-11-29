onAfterBootstrap((e) => {
    try {
        const settings = $app.settings()
        
        // Check if rateLimits object exists (PB v0.22 quirk)
        if (!settings.rateLimits) {
            settings.rateLimits = { enabled: false, rules: [] }
        } else {
            settings.rateLimits.enabled = false
            settings.rateLimits.rules = []
        }
        
        $app.dao().saveSettings(settings)
        console.log("✅ Rate limits permanently disabled via hook.")
    } catch (err) {
        console.log("❌ Hook error:", err)
    }
})
