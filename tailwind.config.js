/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "./node_modules/@cod-network/ui-kit/src/**/*.{js,vue,ts,tsx}",
    "./node_modules/@cod-network/ui-core/src/**/*.{js,vue,ts,tsx}",
    "./node_modules/@cod-network/ui-theme/src/**/*.{js,vue,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(var(--tw-primary))',
        purple: {
          default: '#2F1739',
          900: '#2F1739',
        },
        zinc: {
          850: '#1a1d21',
        },
        dark:'#212529',

        // Tailwind CSS Custom Properties for our design system
        "tw-primary": 'hsl(var(--tw-primary))',
        "tw-primary-foreground": 'hsl(var(--tw-primary-foreground))',
        "tw-primary-tint": 'hsl(var(--tw-primary-tint))',
        "tw-primary-shade": 'hsl(var(--tw-primary-shade))',

        "tw-secondary": 'hsl(var(--tw-secondary))',
        "tw-secondary-foreground": 'hsl(var(--tw-secondary-foreground))',

        "tw-success": 'hsl(var(--tw-success))',
        "tw-success-foreground": 'hsl(var(--tw-success-foreground))',

        "tw-accent": 'hsl(var(--tw-accent))',
        "tw-accent-foreground": 'hsl(var(--tw-accent-foreground))',

        "tw-danger": 'hsl(var(--tw-danger))',
        "tw-danger-foreground": 'hsl(var(--tw-danger-foreground))',

        "tw-muted": 'hsl(var(--tw-muted))',
        "tw-muted-foreground": 'hsl(var(--tw-muted-foreground))',

        "tw-warning": 'hsl(var(--tw-warning))',
        "tw-warning-foreground": 'hsl(var(--tw-warning-foreground))',

        "tw-info": 'hsl(var(--tw-info))',
        "tw-info-foreground": 'hsl(var(--tw-info-foreground))',

        "tw-card": 'hsl(var(--tw-card))',
        "tw-card-foreground": 'hsl(var(--tw-card-foreground))',

        "tw-border": 'hsl(var(--tw-border))',
        "tw-ring": 'hsl(var(--tw-ring))',
        "tw-background": 'hsl(var(--tw-background))',
        "tw-foreground": 'hsl(var(--tw-foreground))',
        "tw-input": 'hsl(var(--tw-input))',

      },
    }
  },
  plugins: [],
  important: 'body', // Increase importance of Tailwind styles over other styles
}
