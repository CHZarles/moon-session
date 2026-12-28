// MoonSessionOpener: register as the macOS default browser.
// Every http/https link clicked in any app lands here first; instead of
// opening a raw tab, it asks the moon-session bridge to open a session.
import Cocoa

class AppDelegate: NSObject, NSApplicationDelegate {
    func application(_ application: NSApplication, open urls: [URL]) {
        for url in urls { forward(url) }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) { NSApp.terminate(nil) }
    }
    func forward(_ url: URL) {
        var req = URLRequest(url: URL(string: "http://127.0.0.1:8795/open-session")!)
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "content-type")
        req.httpBody = try? JSONSerialization.data(withJSONObject: ["url": url.absoluteString])
        let sem = DispatchSemaphore(value: 0)
        URLSession.shared.dataTask(with: req) { _, _, err in
            if err != nil {
                // Bridge offline: fall back to Chrome so the link is never lost.
                NSWorkspace.shared.open([url], withAppBundleIdentifier: "com.google.Chrome",
                                        options: [], additionalEventParamDescriptor: nil, launchIdentifiers: nil)
            }
            sem.signal()
        }.resume()
        _ = sem.wait(timeout: .now() + 3)
    }
}
let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.run()
