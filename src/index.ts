import { default as Alipay } from './pay';
import { default as AliLogin } from './register';

export default {
  /**
   * @function pay
   * @description 支付
   * @returns {Promise<unknown>}
   */
  pay: Alipay,
  /**
   * @function login
   * @description 登录
   * @returns {Promise<unknown>}
  */
  login: AliLogin,
}
