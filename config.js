// Oracle Media Live Cloud Sync & Call Configuration
// -------------------------------------------------------------------
// To enable REAL-TIME chat, file/report sharing, member join alerts,
// request notifications, and incoming video/audio call alerts across
// ALL devices (phones, tablets, laptops):
//
// 1. Go to https://console.firebase.google.com/ (free Spark plan)
// 2. Create a project -> Build -> Realtime Database -> Create Database
// 3. Copy your Database URL (looks like:
//      https://your-project-default-rtdb.firebaseio.com
//    )
// 4. Paste it between the quotes below, commit & push to GitHub.
//    (You can also paste it inside the app under Settings -> Live Cloud Sync!)
// -------------------------------------------------------------------

window.ORACLE_MEDIA_CONFIG = {
  appVersion: "2.1.0",
  firebaseDatabaseUrl: "",
  workspaceRoomId: "oracle-media-main",
  jitsiDomain: "meet.jit.si",
  maxInlineFileBytes: 450 * 1024 // 450 KB fast cloud sync limit per attachment
};
