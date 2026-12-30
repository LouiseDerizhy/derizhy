import type { Software } from "#lib/type/data-type.js";

// The text is condensed from the README of each repository
export const software: Software[] = [
    {
        id: "pdf-manager",
        title: "PDF Manager",
        subtitle: "Split, merge, compress and read PDF files",
        icon: "fa-solid fa-file-pdf",
        version: "0.3.0",
        platforms: ["Windows", "Android"],
        summary:
            "An offline app for working with PDF files. Nothing leaves your device, and your originals are never modified: every result is a new file, and you see a preview of the plan before anything is written.",
        downloads: [
            {
                label: "Windows (.exe)",
                icon: "fa-brands fa-windows",
                link: "https://github.com/LouiseDerizhy/pdf-manager/releases/download/v0.3.0/PDF-Manager_0.3.0_x64-setup.exe",
                size: "5.5 MB",
            },
            {
                label: "Windows (.msi)",
                icon: "fa-brands fa-windows",
                link: "https://github.com/LouiseDerizhy/pdf-manager/releases/download/v0.3.0/PDF-Manager_0.3.0_x64.msi",
                size: "7 MB",
            },
            {
                label: "Android (.apk)",
                icon: "fa-brands fa-android",
                link: "https://github.com/LouiseDerizhy/pdf-manager/releases/download/v0.3.0/PDF-Manager_0.3.0_android-arm64.apk",
                size: "13.6 MB",
            },
        ],
        github: "https://github.com/LouiseDerizhy/pdf-manager",
        details: [
            {
                title: "Features",
                points: [
                    "**Split** by page ranges, every N pages, equal parts, one file per page, bookmarks, or from a list.",
                    "**Merge** files by dragging them in, then sort, reorder, and pick page ranges and rotation per file.",
                    "**Compress** with Lossless, Balanced and Strong presets, or a custom image DPI and quality, and compare the result side by side with the original.",
                    "**Read** several PDFs in tabs, with search, outline, bookmarks with notes, night pages, book view, presentation and full screen.",
                    "Available in English and Bahasa Indonesia, with light and dark themes.",
                ],
            },
            {
                title: "Good to Know",
                points: [
                    "The builds are signed with a self-signed certificate, so Windows SmartScreen and Android may show a warning the first time.",
                    "Installing on Windows needs administrator permission. Your current default PDF app stays the default.",
                    "The Android version is for 64-bit ARM (arm64) devices. Results are saved to Documents/PDF Manager by default.",
                    "It can also be built from source for macOS and Linux.",
                ],
            },
        ],
        techs: ["Tauri 2", "Rust", "Svelte 5", "SvelteKit", "PDF.js"],
    },
    {
        id: "password-storage",
        title: "Password Storage",
        subtitle: "A fully offline password vault for Android",
        icon: "fa-solid fa-vault",
        version: "0.1.6",
        platforms: ["Android 8.0+"],
        summary:
            "One user, one device, no network, no cloud, no sync. Credentials are stored per service, encrypted at rest, and unlocked by an 8-digit PIN or biometrics.",
        downloads: [
            {
                label: "Android (.apk)",
                icon: "fa-brands fa-android",
                link: "https://github.com/LouiseDerizhy/password-storage/releases/download/v0.1.6/password-storage-0.1.6.apk",
                size: "11.3 MB",
            },
        ],
        github: "https://github.com/LouiseDerizhy/password-storage",
        details: [
            {
                title: "Features",
                points: [
                    "**Per-service entries** with username or ID, email, phone, password and PIN.",
                    "**Unlock** with an 8-digit PIN, or biometrics if you opt in. The vault locks again whenever the app goes to the background.",
                    "**Search** by service and **sort** alphabetically or in your own drag-and-drop order.",
                    "**Export and import** as an encrypted file protected by its own passphrase.",
                    "Available in English and Bahasa Indonesia, with light and dark themes.",
                ],
            },
            {
                title: "Security",
                points: [
                    "The app has **no internet permission**, and no analytics, ads or crash reporting.",
                    "The whole database is encrypted with SQLCipher, and its key is never stored in plain form.",
                    "Wrong PINs trigger an increasing lockout, up to 1 hour.",
                    "Screenshots and screen recording are blocked, and copied passwords are cleared from the clipboard after 30 seconds.",
                ],
            },
            {
                title: "Good to Know",
                points: [
                    "If you forget the PIN, the data **cannot be recovered**.",
                    "There is no automatic backup. If you lose or reset the phone, the data is gone unless you made an export file and still know its passphrase.",
                ],
            },
        ],
        techs: ["Kotlin", "Jetpack Compose", "Room", "SQLCipher", "Argon2"],
    },
];
