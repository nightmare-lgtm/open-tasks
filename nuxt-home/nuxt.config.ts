// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxt/image', '@pinia/nuxt', 'vuetify-nuxt-module', '@nuxtjs/i18n'],
  css: ['bootstrap/dist/css/bootstrap.min.css',
    'flag-icons/css/flag-icons.min.css',
    '~/assets/scss/global.scss'
  ],
  app:{
        head: {
      title: 'OpenTasks - Доска задач', 
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/main-favicon.svg' },
      ],
    },
  },
   build: {
  transpile: ['vuetify']
  },
  runtimeConfig: {
  yandexApiKey: process.env.YANDEX_GEOCODER_API_KEY,
  public: {
    apiBase: process.env.NUXT_PUBLIC_API_BASE
  },
},
i18n: {
  //пока пришлось отключить, т.к есть баг с переключением языка при переходах по страницам
    defaultLocale: 'ru', 
    detectBrowserLanguage: false,
    strategy: 'no_prefix', 
     locales: [
       { code: 'ru', name: 'Русский', file: 'ru.json' },
       { code: 'en', name: 'English', file: 'en.json' },
       { code: 'kk-Latn', name: 'Qazaqşa', file: 'kk-Latn.json' },
       { code: 'sr-Cyrl', name: 'Српски', file: 'sr-Cyrl.json' }
     ],
  },

  // nitro: {
  //   routeRules: {
  //     '/about': { static: true },   // страница генерируется один раз
  //     '/blog/**': { swr: 60 }       // кеш на 60 секунд
  //   }
  // }
});