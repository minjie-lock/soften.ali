import { NativeModules } from "react-native";
const NativeAliLoginModule = NativeModules.AliLoginModule;
function Login(key) {
    const state = new Promise((resolve, reject)=>{
        try {
            NativeAliLoginModule.login(key, (status)=>{
                resolve(status);
            });
        } catch (error) {
            reject(error);
        }
    });
    return state;
}
export { Login as default };
