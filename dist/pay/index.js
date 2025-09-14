import { NativeModules, Platform } from "react-native";
const NativeAliPayModule = NativeModules.AliPayModule;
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
                const response = 'ios' === Platform.OS ? [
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
export { Status, Alipay as default };
