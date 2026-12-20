"use strict";
/**
 * @format
 */
Object.defineProperty(exports, "__esModule", { value: true });
var react_native_1 = require("react-native");
var App_1 = require("./src/core/App");
var app_json_1 = require("./src/core/app.json");
react_native_1.AppRegistry.registerComponent(app_json_1.name, function () { return App_1.default; });
