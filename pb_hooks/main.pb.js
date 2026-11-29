onAfterBootstrap((e) => {
    try {
        const settings = $app.settings()
        settings.rateLimits.enabled = false
        settings.rateLimits.rules = []
        $app.dao().saveSettings(settings)
        console.log("✅ Rate limits permanently disabled via hook.")
    } catch (err) {
        console.log("❌ Failed to disable rate limits:", err)
    }
})
