
import { NativeModules, Platform } from 'react-native';

const NativeAliPayModule = NativeModules.AliPayModule;

export const Status = {
 '9000': '订单支付成功',
 '8000': '正在处理中，支付结果未知（有可能已经支付成功），请查询商户订单列表中订单的支付状态',
 '4000': '订单支付失败',
 '5000': '重复请求',
 '6001': '用户中途取消',
 '6002': '网络连接出错',
 '6004': '支付结果未知（有可能已经支付成功），请查询商户订单列表中订单的支付状态',
} as const;

export type AlipayEvent = {
  memo: string;
  /**
   * 支付信息
  */
  result: keyof typeof Status;
  /**
   * 支付状态码
  */
  resultStatus:  keyof typeof Status;
};

/**
 * @function Alipay
 * @description 调起支付宝支付模块
 * @param {string} info - 订单信息
 * @returns {Promise<AlipayEvent>}
 */
export default function Alipay(info: string): Promise<AlipayEvent> {
  return new Promise((resolve, reject) => {
    try {
      NativeAliPayModule.pay(info, (result: AlipayEvent) => {
       const response = (Platform.OS === 'ios' ? [result] : result) as AlipayEvent;
        resolve(response);
      });
    } catch (error) {
      reject(error);
    }
  });
}

/**
 * @function createScheme
 * @description 设置支付宝 URL Schemes
 * @param {string} scheme
 * @param scheme 
 */
Alipay.createScheme = (scheme: string) => {
  NativeAliPayModule?.setPayScheme?.(scheme);
}


/**
 * @function createSandbox
 * @description 设置支付宝沙盒环境
 * @param {boolean} when
 */
Alipay.createSandbox = (when: boolean) => {
  NativeAliPayModule.setPaySandbox(when);
}