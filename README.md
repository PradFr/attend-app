# KAHE Attendance app

Mobile and browser attendance app for students and faculty.

- [Download the Android app](https://kahe-attendance-download.vercel.app)
- [Open the browser app](https://kahe-attendance.vercel.app)
- [Release notes and APKs](https://github.com/PradFr/attend-app/releases)

Current Android release: **1.0.6**, version code **7**, for Android 7.0+ on 32-bit and 64-bit ARM devices.

The app source is in `KAHE-mobile-attendance-frontend-api/`. The download website is in `download-page/`, and `src/types/` contains shared TypeScript contracts.

Build updates with the existing signing identity so installed copies can update without being uninstalled.


Web deployment update (2026-12-06): the browser client uses the migrated institution API domain and the refreshed logo/forest-green UI. Existing faculty web sign-out, continuous scanning, batch timetable filtering, Android keyboard handling and QR recovery are preserved. Verified 55 client tests, TypeScript and a web export even with a stale old-server build override. Android 1.0.8 startup correction is being built separately in PradFr/attendance on app/new-server-ui; a website deployment does not enable a mandatory app-update policy.
