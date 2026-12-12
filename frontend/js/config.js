(function () {
  window.FoodRescueConfig = Object.freeze({
    apiBaseUrl: (window.FOODRESCUE_API_BASE_URL || "https://foodrescue-ai-backend.onrender.com").replace(/\/+$/, ""),
    tokenStorageKey: "foodrescue.accessToken",
    userStorageKey: "foodrescue.user",
    maxImageSizeBytes: 10 * 1024 * 1024
  });
})();
