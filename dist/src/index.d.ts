import { default as Alipay } from './pay';
import { default as AliLogin } from './register';
declare const _default: {
    /**
     * @function pay
     * @description 支付
     * @returns {Promise<unknown>}
     */
    pay: typeof Alipay;
    /**
     * @function login
     * @description 登录
     * @returns {Promise<unknown>}
    */
    login: typeof AliLogin;
};
export default _default;
