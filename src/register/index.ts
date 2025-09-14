import { NativeModules } from 'react-native';

const NativeAliLoginModule = NativeModules.AliLoginModule;


/**
 * @function Login
 * @description 调起支付宝登录模块
 * @returns {Promise<unknown>}
 */
export default function Login(key: string): Promise<unknown> {

  const state = new Promise((resolve, reject) => {
    try {
      NativeAliLoginModule.login(key, (status) => {
        resolve(status);
      });
    } catch (error) {
      reject(error);
    }
  });

  return state;
}