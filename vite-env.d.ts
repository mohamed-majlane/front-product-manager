interface ImportMetaEnv {
    readonly VITE_COD_API_TOKEN: string;
    readonly VITE_API_DOMAIN: string;
    readonly VITE_ENCRYPTION_KEY: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
 
declare module '*.vue' {
    import type { DefineComponent } from 'vue'
    const component: DefineComponent<{}, {}, any>
    export default component
}