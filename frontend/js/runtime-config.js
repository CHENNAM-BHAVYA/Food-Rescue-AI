(function () {
  // Deployment: set this before frontend scripts are loaded.
  // Example: window.FOODRESCUE_API_BASE_URL = "https://api.example.com";
  if (!window.FOODRESCUE_API_BASE_URL) {
    window.FOODRESCUE_API_BASE_URL = "http://127.0.0.1:8000";
  }
})();
