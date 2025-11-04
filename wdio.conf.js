export const config = {
  runner: "local",
  path: "/wd/hub",
  port: 4723,
  specs: ["./test/appdemo.test.js"],
  framework: "mocha",
  services: ["appium"],
  capabilities: [
    {
      "appium:platformName": "Android",
      "appium:deviceName": "emulator-5554", 
      "appium:platformVersion": "16", 
      "appium:automationName": "UiAutomator2",
      "appium:appPackage": "io.appium.android.apis", 
      "appium:appActivity": ".ApiDemos", 
    },
  ],
  mochaOpts: {
    timeout: 60000,
  },
};
