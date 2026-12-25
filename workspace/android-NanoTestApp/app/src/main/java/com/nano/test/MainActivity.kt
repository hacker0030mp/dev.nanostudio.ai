package com.nano.test
import android.app.Activity
import android.os.Bundle
import android.webkit.WebView
class MainActivity:Activity(){override fun onCreate(savedInstanceState:Bundle?){super.onCreate(savedInstanceState);val w=WebView(this);w.settings.javaScriptEnabled=true;setContentView(w);w.loadUrl("https://example.com")}}