(() => {
    const origin = "https://fiem-facilities.github.io";
    const allowed = ["/factory-inventory-test/admin.html", "/factory-inventory-test/tablet.html"];
    globalThis.WMS_CONFIG = Object.freeze({
        enabled: location.origin === origin && allowed.includes(location.pathname),
        stage: "staging",
        origin,
        expectedProject: "factory-inventory-test",
        releaseApproved: false,
        firebase: Object.freeze({
    "apiKey": "AIzaSyBp5ai0Pu0TOyBYIiBaaUKZmWNK53w7lGg",
    "authDomain": "factory-inventory-test.firebaseapp.com",
    "projectId": "factory-inventory-test",
    "storageBucket": "factory-inventory-test.firebasestorage.app",
    "messagingSenderId": "494418810100",
    "appId": "1:494418810100:web:7e6d26e76491eed8ff7aa1"
})
    });
})();
