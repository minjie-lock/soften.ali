export declare const Status: {
    readonly '9000': "订单支付成功";
    readonly '8000': "正在处理中，支付结果未知（有可能已经支付成功），请查询商户订单列表中订单的支付状态";
    readonly '4000': "订单支付失败";
    readonly '5000': "重复请求";
    readonly '6001': "用户中途取消";
    readonly '6002': "网络连接出错";
    readonly '6004': "支付结果未知（有可能已经支付成功），请查询商户订单列表中订单的支付状态";
};
export type AlipayEvent = {
    memo: string;
    /**
     * 支付信息
    */
    result: keyof typeof Status;
    /**
     * 支付状态码
    */
    resultStatus: keyof typeof Status;
};
/**
 * @function Alipay
 * @description 调起支付宝支付模块
 * @param {string} info - 订单信息
 * @returns {Promise<AlipayEvent>}
 */
declare function Alipay(info: string): Promise<AlipayEvent>;
declare namespace Alipay {
    var createScheme: (scheme: string) => void;
    var createSandbox: (when: boolean) => void;
}
export default Alipay;
