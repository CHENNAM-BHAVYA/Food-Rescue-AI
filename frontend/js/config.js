(function () {
  window.FoodRescueConfig = Object.freeze({
    apiBaseUrl: (window.FOODRESCUE_API_BASE_URL || "http://127.0.0.1:8000").replace(/\/+$/, ""),
    tokenStorageKey: "foodrescue.accessToken",
    userStorageKey: "foodrescue.user",
    maxImageSizeBytes: 10 * 1024 * 1024
  });
})();
