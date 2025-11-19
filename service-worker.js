self.addEventListener("install", (e) => {
console.log("Service Worker Installed");
});


self.addEventListener("fetch", (event) => {
// يمكن إضافة كاش هنا لاحقًا لتحسين العمل بدون إنترنت
});