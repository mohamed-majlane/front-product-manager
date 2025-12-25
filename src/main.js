import App from './App.vue'
import router from '@/router'
import { createCodApp } from '@cod-network/ui-app'
import { installCodTheme } from '@cod-network/ui-theme-bo'
import { uiKit } from '@/config'

import '@cod-network/ui-theme-bo/css'
import '@cod-network/ui-app/css';
import './styles/index.css';

createCodApp({
    appComponent: App,
    router,
    setup({ app, router }) {
        app.use(uiKit)
        installCodTheme(app, router)
    }
});
