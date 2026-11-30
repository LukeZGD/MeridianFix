// from https://github.com/joyqi/mobile-device-js
canvas = document.createElement('canvas');
gl = canvas.getContext('experimental-webgl');
debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
glRenderer = debugInfo == null ? 'unknown' : gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
userAgent = window.navigator.userAgent;
window.onload = function() {
    if (userAgent.includes("10_3_2") || userAgent.includes("10_3_3")) {
        window.location.replace('./substrate');
    } else {
        window.location.replace('./substitute');
    }
};
