package com.soften.ali;

import com.alipay.sdk.app.AuthTask;
import com.facebook.react.bridge.*;

import java.util.Map;

public class AliLoginModule extends ReactContextBaseJavaModule {
  public AliLoginModule(ReactApplicationContext reactContext) {
    super(reactContext);
  }

  @Override
  public String getName() {
    return "AliLoginModule";
  }

  @ReactMethod
  public void login(String authInfo, Callback callback) {
    new Thread(() -> {
      AuthTask authTask = new AuthTask(getCurrentActivity());
      Map<String, String> result = authTask.authV2(authInfo, true);
      WritableMap map = Arguments.createMap();
      map.putString("result", result.get("result"));
      map.putString("resultStatus", result.get("resultStatus"));
      callback.invoke(map);
    }).start();
  }
}
