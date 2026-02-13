import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';
import animate from 'tailwindcss-animate';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ['class'],
    content: ['index.html', 'src/**/*.{js,ts,jsx,tsx,html,css}'],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px'
            }
        },
        extend: {
            colors: {
                border: 'oklch(var(--border))',
                input: 'oklch(var(--input))',
                ring: 'oklch(var(--ring) / <alpha-value>)',
                background: 'oklch(var(--background))',
                foreground: 'oklch(var(--foreground))',
                primary: {
                    DEFAULT: 'oklch(var(--primary) / <alpha-value>)',
                    foreground: 'oklch(var(--primary-foreground))'
                },
                secondary: {
                    DEFAULT: 'oklch(var(--secondary) / <alpha-value>)',
                    foreground: 'oklch(var(--secondary-foreground))'
                },
                destructive: {
                    DEFAULT: 'oklch(var(--destructive) / <alpha-value>)',
                    foreground: 'oklch(var(--destructive-foreground))'
                },
                muted: {
                    DEFAULT: 'oklch(var(--muted) / <alpha-value>)',
                    foreground: 'oklch(var(--muted-foreground) / <alpha-value>)'
                },
                accent: {
                    DEFAULT: 'oklch(var(--accent) / <alpha-value>)',
                    foreground: 'oklch(var(--accent-foreground))'
                },
                popover: {
                    DEFAULT: 'oklch(var(--popover))',
                    foreground: 'oklch(var(--popover-foreground))'
                },
                card: {
                    DEFAULT: 'oklch(var(--card))',
                    foreground: 'oklch(var(--card-foreground))'
                },
                blush: {
                    light: 'oklch(var(--blush-light))',
                    medium: 'oklch(var(--blush-medium))',
                    deep: 'oklch(var(--blush-deep))',
                    intense: 'oklch(var(--blush-intense))'
                },
                rose: {
                    soft: 'oklch(var(--rose-soft))',
                    warm: 'oklch(var(--rose-warm))',
                    deep: 'oklch(var(--rose-deep))'
                },
                glow: {
                    soft: 'oklch(var(--glow-soft))',
                    warm: 'oklch(var(--glow-warm))'
                }
            },
            borderRadius: {
                lg: 'var(--radius)',
                md: 'calc(var(--radius) - 2px)',
                sm: 'calc(var(--radius) - 4px)'
            },
            fontFamily: {
                cursive: ['Dancing Script', 'cursive'],
                serif: ['Crimson Text', 'serif']
            },
            boxShadow: {
                'glow-soft': '0 0 20px oklch(var(--glow-soft) / 0.4)',
                'glow-warm': '0 0 30px oklch(var(--glow-warm) / 0.5)',
                'rose-glow': '0 4px 20px oklch(var(--rose-soft) / 0.4)'
            },
            keyframes: {
                'accordion-down': {
                    from: { height: '0' },
                    to: { height: 'var(--radix-accordion-content-height)' }
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: '0' }
                },
                'ink-flow': {
                    '0%': { opacity: '0', filter: 'blur(4px)', letterSpacing: '0.1em' },
                    '50%': { opacity: '0.7', filter: 'blur(2px)' },
                    '100%': { opacity: '1', filter: 'blur(0)', letterSpacing: 'normal' }
                },
                'gentle-shake': {
                    '0%, 100%': { transform: 'translateX(0)' },
                    '25%': { transform: 'translateX(-8px) rotate(-2deg)' },
                    '75%': { transform: 'translateX(8px) rotate(2deg)' }
                },
                'soft-zoom': {
                    '0%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                    '100%': { transform: 'scale(1)' }
                },
                'subtle-tremble': {
                    '0%, 100%': { transform: 'translate(0, 0)' },
                    '10%': { transform: 'translate(-2px, 1px)' },
                    '20%': { transform: 'translate(2px, -1px)' },
                    '30%': { transform: 'translate(-1px, 2px)' },
                    '40%': { transform: 'translate(1px, -2px)' },
                    '50%': { transform: 'translate(-2px, 1px)' }
                }
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
                'ink-flow': 'ink-flow 0.8s ease-out',
                'gentle-shake': 'gentle-shake 0.5s ease',
                'soft-zoom': 'soft-zoom 4s ease-out',
                'subtle-tremble': 'subtle-tremble 4s ease-out'
            }
        }
    },
    plugins: [typography, containerQueries, animate]
};
