let baseSettings = {
  theme: "dark",
  notifications: true
};

let newSettings = {
  ...baseSettings,
  autoSave: true,
  locationAccess: false
};

console.log(newSettings);
console.log(baseSettings);

