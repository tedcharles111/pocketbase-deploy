onAfterBootstrap((e) => {
    try {
        const settings = $app.settings()
        
        // In v0.23+, this is fully writable
        settings.rateLimits.enabled = false
        settings.rateLimits.rules = []
        
        $app.save(settings)
        console.log("✅ Rate limits permanently disabled via v0.23 hook.")
    } catch (err) {
        console.log("❌ Hook error:", err)
    }
})
