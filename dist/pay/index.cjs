"use strict";
var __webpack_require__ = {};
(()=>{
    __webpack_require__.d = (exports1, definition)=>{
        for(var key in definition)if (__webpack_require__.o(definition, key) && !__webpack_require__.o(exports1, key)) Object.defineProperty(exports1, key, {
            enumerable: true,
            get: definition[key]
        });
    };
})();
(()=>{
    __webpack_require__.o = (obj, prop)=>Object.prototype.hasOwnProperty.call(obj, prop);
})();
(()=>{
    __webpack_require__.r = (exports1)=>{
        if ('undefined' != typeof Symbol && Symbol.toStringTag) Object.defineProperty(exports1, Symbol.toStringTag, {
            value: 'Module'
        });
        Object.defineProperty(exports1, '__esModule', {
            value: true
        });
    };
})();
var __webpack_exports__ = {};
__webpack_require__.r(__webpack_exports__);
__webpack_require__.d(__webpack_exports__, {
    Status: ()=>Status,
    default: ()=>Alipay
});
const external_react_native_namespaceObject = require("react-native");
const NativeAliPayModule = external_react_native_namespaceObject.NativeModules.AliPayModule;
const Status = {
    9000: "\u8BA2\u5355\u652F\u4ED8\u6210\u529F",
    8000: "\u6B63\u5728\u5904\u7406\u4E2D\uFF0C\u652F\u4ED8\u7ED3\u679C\u672A\u77E5\uFF08\u6709\u53EF\u80FD\u5DF2\u7ECF\u652F\u4ED8\u6210\u529F\uFF09\uFF0C\u8BF7\u67E5\u8BE2\u5546\u6237\u8BA2\u5355\u5217\u8868\u4E2D\u8BA2\u5355\u7684\u652F\u4ED8\u72B6\u6001",
    4000: "\u8BA2\u5355\u652F\u4ED8\u5931\u8D25",
    5000: "\u91CD\u590D\u8BF7\u6C42",
    6001: "\u7528\u6237\u4E2D\u9014\u53D6\u6D88",
    6002: "\u7F51\u7EDC\u8FDE\u63A5\u51FA\u9519",
    6004: "\u652F\u4ED8\u7ED3\u679C\u672A\u77E5\uFF08\u6709\u53EF\u80FD\u5DF2\u7ECF\u652F\u4ED8\u6210\u529F\uFF09\uFF0C\u8BF7\u67E5\u8BE2\u5546\u6237\u8BA2\u5355\u5217\u8868\u4E2D\u8BA2\u5355\u7684\u652F\u4ED8\u72B6\u6001"
};
function Alipay(info) {
    return new Promise((resolve, reject)=>{
        try {
            NativeAliPayModule.pay(info, (result)=>{
                const response = 'ios' === external_react_native_namespaceObject.Platform.OS ? [
                    result
                ] : result;
                resolve(response);
            });
        } catch (error) {
            reject(error);
        }
    });
}
Alipay.createScheme = (scheme)=>{
    NativeAliPayModule?.setPayScheme?.(scheme);
};
Alipay.createSandbox = (when)=>{
    NativeAliPayModule.setPaySandbox(when);
};
exports.Status = __webpack_exports__.Status;
exports["default"] = __webpack_exports__["default"];
for(var __webpack_i__ in __webpack_exports__)if (-1 === [
    "Status",
    "default"
].indexOf(__webpack_i__)) exports[__webpack_i__] = __webpack_exports__[__webpack_i__];
Object.defineProperty(exports, '__esModule', {
    value: true
});
