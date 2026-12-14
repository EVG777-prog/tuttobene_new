// ================= SETTINGS =================
// TODO(security): Move MONO_TOKEN to a server-side endpoint / serverless function
// so the merchant token is never exposed in client-side code.
const GOOGLE_DOCS_API = 'AIzaSyCrotry1_Z4j84WCDjqntaMspOsBy8WuuM';
const SHEET_ID = '1pajsXnEXNPkL53da424YrCWIwZVIQiGPM27ftzG2o2w';
const MONO_TOKEN = 'mRGb1l9pB2MKb8l0tXkdfxg';
const REDIRECT_URL = 'https://tuttobene.net.ua/';

const IS_LOCAL_ENV =
  window.location.protocol === 'file:' ||
  ['localhost', '127.0.0.1'].includes(window.location.hostname);

const EMAILJS_CONFIG = IS_LOCAL_ENV
  ? {
      publicKey: '9NrzRKhONto4fFaOO',
      serviceId: 'service_z6p96ae',
      templateSign: 'template_455bdyt',
      templateTelegram: 'template_56xsm8g',
    }
  : {
      publicKey: '-sRJivwCLAK6_wDTd',
      serviceId: 'service_cxrlixg',
      templateSign: 'template_nwvu1pd',
      templateTelegram: 'template_vjb49ud',
    };

const EMAILJS_PUBLIC_KEY = EMAILJS_CONFIG.publicKey;
const EMAILJS_SERVICE_ID = EMAILJS_CONFIG.serviceId;
const EMAILJS_TEMPLATE_ID_SIGN = EMAILJS_CONFIG.templateSign;
const EMAILJS_TEMPLATE_ID_TELEGRAM = EMAILJS_CONFIG.templateTelegram;
