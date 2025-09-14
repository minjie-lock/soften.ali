#import "AliLoginModule.h"
#import <React/RCTBridgeModule.h>
#import <AlipaySDK/AlipaySDK.h>

@implementation AliLoginModule

RCT_EXPORT_MODULE();

RCT_EXPORT_METHOD(login:(NSString *)authInfo callback:(RCTResponseSenderBlock)callback)
{
  [[AlipaySDK defaultService] auth_V2WithInfo:authInfo fromScheme:@"yourScheme" callback:^(NSDictionary *resultDic) {
    callback(@[resultDic]);
  }];
}

@end
