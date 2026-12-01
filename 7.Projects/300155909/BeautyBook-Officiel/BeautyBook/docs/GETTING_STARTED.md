# Getting started

[← Back to README](../README.md)

This guide covers local development on a Mac. Start with the browser demo to verify the backend, then configure the NativeScript app.

## 1. Get the project

### Downloaded ZIP

If the source archive is in Downloads:

```bash
cd ~/Downloads
unzip BeautyBook-source.zip
cd BeautyBook
```

If you downloaded GitHub's **Code → Download ZIP**, the extracted directory may instead be named `BeautyBook-main`. Open that folder before continuing.

### Existing GitHub repository

Use **Code → HTTPS** in your repository to copy its actual clone URL. Run `git clone` with that URL, then change into the downloaded directory. Do not enter passwords or access tokens into project source files.

## 2. Start the backend

Check Python:

```bash
python3 --version
```

Use Python 3.10 or newer. From the project root:

```bash
python3 backend/server.py
```

The server listens on `0.0.0.0:8000` and creates `backend/beautybook.sqlite3` automatically. Keep this terminal running. Press **Control + C** to stop it.

Open:

- Browser demo: **http://localhost:8000**
- Health endpoint: **http://localhost:8000/api/health**

Expected health response:

```json
{"ok": true, "timezone": "America/Toronto", "currency": "CAD"}
```

The server binds to all network interfaces so devices on your trusted local network can reach it. Do not forward it directly to the public Internet as a production server.

### Optional environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `8000` | Backend and browser server port |
| `BEAUTYBOOK_DB` | `backend/beautybook.sqlite3` | Persistent SQLite file location |

```bash
PORT=8080 python3 backend/server.py
```

For reliable database relocation, set `BEAUTYBOOK_DB` to an absolute path.

## 3. Open the web demo on your phone

1. Connect your phone and Mac to the same trusted Wi-Fi network.
2. Keep the backend running.
3. Find your Mac's Wi-Fi address in **System Settings → Wi-Fi → Details → TCP/IP**, or try:

   ```bash
   ipconfig getifaddr en0
   ```

4. In your phone's browser, open `http://YOUR_MAC_IP:8000`, replacing `YOUR_MAC_IP` with the address you found.
5. Allow the local connection through the Mac firewall if prompted.

This runs the **browser demo**, not an installed NativeScript app. Use fictional contact details when testing over plain HTTP.

## 4. Prepare native development

### Shared tools

Install Node.js compatible with NativeScript 9; Node 22 LTS is recommended. Then:

```bash
npm install -g nativescript
cd mobile
npm ci
ns doctor
```

### iPhone / iOS simulator

- Install Xcode from the Mac App Store and launch it to complete first-run setup.
- Install an iOS simulator runtime through Xcode's component/platform settings if needed.
- Ensure Xcode's command-line tools are selected. If `ns doctor` requests it:

  ```bash
  sudo xcode-select -s /Applications/Xcode.app/Contents/Developer
  ```

- Follow any remaining platform dependency instructions from `ns doctor`.

For a physical iPhone, also enable Developer Mode as required by iOS, trust the connected Mac, and configure your Apple development team/signing in Xcode. Apple account and provisioning restrictions depend on your development setup.

### Android

Install the Android SDK, a compatible JDK, and an emulator or USB-connected Android device. Enable developer options and USB debugging on a physical device. Use `ns doctor` to identify any missing tools.

## 5. Configure native API access

Edit `mobile/app/config.ts`:

```ts
export const API_BASE = 'https://your-backend.example.com';
```

Replace the example with the HTTPS origin of your actual backend, with **no trailing slash and no `/api` suffix**.

For development, you may use an HTTPS tunnel that forwards to your Mac's port 8000. The tunnel must forward JSON requests directly; an interactive password or access page will prevent the app from using the API. Do not commit private tunnel credentials.

Important distinctions:

- `localhost` on a physical phone means the phone itself, not your Mac.
- A private LAN HTTP address may work in a phone's browser but is blocked by the native app's default transport security.
- Android cleartext protections and iOS ATS remain enabled in this project.
- The API client adds `/api` automatically.
- Guest identity and favourites do not sync between the browser and native app.

## 6. Launch the native app

Run from `mobile/`:

```bash
ns run ios
# or
ns run android
```

To list available devices:

```bash
ns device
```

To select a specific physical device or simulator:

```bash
ns run ios --device DEVICE_ID
```

Replace `DEVICE_ID` with an identifier reported by the CLI. Native execution was not verified in the original development workspace; resolve platform diagnostics and test both platforms before release.

## 7. Verify changes

From the project root:

```bash
python3 -m unittest discover -s tests -v
npm --prefix mobile run typecheck
```

For browser tests, keep the backend running in another terminal:

```bash
npm ci
npx playwright install --with-deps chromium
npm run test:browser
```

The API tests use a temporary database. The browser test uses the configured running API, creates a demo guest session/reservation, and cancels that reservation. Do not run it against a real customer environment. It writes preview screenshots in the project root.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| `python3` not found | Install a current Python 3 release and reopen Terminal. |
| `No such file or directory` | Run `pwd` and `ls`; the project root must contain `backend`, `mobile`, and `web`. |
| Port 8000 is occupied | Stop the other process or launch with `PORT=8080`; update the browser/tunnel target accordingly. |
| Phone cannot open the demo | Check Wi-Fi, Mac IP address, firewall, port, and that the server is still running. |
| Native app requests `API_BASE` configuration | Replace the placeholder in `mobile/app/config.ts`, then rebuild/reload the app. |
| Native app fails to connect | Verify HTTPS, certificate trust, tunnel availability, and that `/api/health` returns JSON. |
| A guest's bookings disappear | Check whether app data/localStorage or the database was reset. There is no account recovery. |
| No available times today | Try tomorrow. Past times and slots within the lead-time window are omitted. |
| `ZoneInfoNotFoundError` | Install timezone data, for example `python3 -m pip install tzdata` for your Python environment. |

## Publishing the source through GitHub's website

1. Create a new repository on GitHub.
2. Choose **uploading an existing file** or **Add file → Upload files**.
3. Upload the project contents, not the enclosing ZIP.
4. Include `README.md`, the complete `docs/` folder, `CONTRIBUTING.md`, `SECURITY.md`, and `CHANGELOG.md`.
5. If replacing an existing README, use **Edit this file** to replace its content if the upload flow does not offer replacement.
6. Commit your changes.

Website uploads do **not** automatically apply `.gitignore`. Exclude `node_modules/`, `platforms/`, `__pycache__/`, `.env`, credentials, and all `*.sqlite3*` files manually. On macOS, **Command + Shift + .** shows hidden files in Finder.

Uploading to GitHub stores the source code. It does not start the Python API or publish the native application. GitHub Pages can serve static files but cannot run this Python/SQLite backend.
