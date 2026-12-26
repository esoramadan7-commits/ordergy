# the web page calls these by name
-keepclassmembers class com.ordergy.app.** { @android.webkit.JavascriptInterface <methods>; }
# no log output in the released app
-assumenosideeffects class android.util.Log { public static *** d(...); public static *** v(...); public static *** i(...); }
