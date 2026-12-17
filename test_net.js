fetch("https://www.google.com")
  .then(r => console.log("Network online, status:", r.status))
  .catch(e => console.log("Offline:", e.message));
