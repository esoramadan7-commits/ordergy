plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

// Background push needs Firebase. Without google-services.json the app still builds and runs; push stays off.
val hasFcm = file("google-services.json").exists()
if (hasFcm) apply(plugin = "com.google.gms.google-services")

android {
    namespace = "com.ordergy.app"
    compileSdk = 36
    defaultConfig {
        applicationId = "com.ordergy.app"
        minSdk = 24
        targetSdk = 36
        versionCode = 3
        versionName = "2.0.0"
        buildConfigField("boolean", "HAS_FCM", hasFcm.toString())
        buildConfigField("String", "APP_URL", "\"https://script.google.com/macros/s/AKfycbx9kmmqqFTGaGXFjXY1XXjjDfLvAcCH6c9ctxHkA4DE7qku6je4f2jts4a4Z7eYQra_dQ/exec\"")
    }
    buildFeatures { buildConfig = true }
    buildTypes {
        // Built unsigned: the owner's key never enters this public repository or its build machine.
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            isDebuggable = false
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
        }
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
    implementation("androidx.core:core-splashscreen:1.0.1")
    implementation(platform("com.google.firebase:firebase-bom:33.1.2"))
    implementation("com.google.firebase:firebase-messaging")
}
