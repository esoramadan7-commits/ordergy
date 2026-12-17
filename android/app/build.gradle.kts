plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Background push needs Firebase. Without google-services.json the app still builds and runs; push stays off.
val hasFcm = file("google-services.json").exists()
if (hasFcm) apply(plugin = "com.google.gms.google-services")

android {
    namespace = "com.ordergy.app"
    compileSdk = 34
    defaultConfig {
        applicationId = "com.ordergy.app"
        minSdk = 24
        targetSdk = 34
        versionCode = 2
        versionName = "1.9"
        buildConfigField("boolean", "HAS_FCM", hasFcm.toString())
        buildConfigField("String", "APP_URL", "\"https://script.google.com/macros/s/AKfycbx9kmmqqFTGaGXFjXY1XXjjDfLvAcCH6c9ctxHkA4DE7qku6je4f2jts4a4Z7eYQra_dQ/exec\"")
    }
    buildFeatures { buildConfig = true }
    buildTypes {
        release { isMinifyEnabled = false }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation(platform("com.google.firebase:firebase-bom:33.1.2"))
    implementation("com.google.firebase:firebase-messaging")
}
