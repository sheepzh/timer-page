import type { DefaultTheme, LocaleSpecificConfig } from 'vitepress'

function nav(): DefaultTheme.NavItem[] {
    return [
        {
            text: "Installation",
            link: "/fr/install"
        },
        {
            text: "Guide",
            link: "/fr/guide/start",
        },
        {
            text: "Blog",
            link: "/fr/blog"
        },
        {
            text: "À propos",
            items: [
                {
                    text: "Journal des versions",
                    link: "https://github.com/sheepzh/timer/blob/main/CHANGELOG.md"
                },
                {
                    text: "Nous soutenir",
                    items: [
                        {
                            text: "Signaler des problèmes",
                            link: "https://github.com/sheepzh/timer/issues"
                        },
                        {
                            text: "Aider à traduire",
                            link: "https://github.com/sheepzh/timer-page",
                        }
                    ]
                },
                {
                    text: "Légal",
                    items: [
                        {
                            text: "Confidentialité",
                            link: "/fr/privacy"
                        },
                        {
                            text: "Licence",
                            link: "https://github.com/sheepzh/timer/blob/main/LICENSE"
                        }
                    ]
                }
            ]
        }
    ]
}

function sidebar(): DefaultTheme.SidebarMulti {
    return {
        "/fr/guide": [
            {
                text: 'Commencer',
                link: '/fr/guide/start',
            },
            {
                text: 'Usages de base',
                collapsed: false,
                items: [
                    {
                        text: 'Suivi',
                        link: '/fr/guide/basic/stat'
                    },
                    {
                        text: 'Analyse',
                        link: '/fr/guide/basic/analysis',
                    },
                    {
                        text: 'Contrôle',
                        link: '/fr/guide/basic/limit',
                    }
                ]
            }, {
                text: 'Synchronisation des données',
                link: '/fr/guide/data'
            }
        ]
    }
}

export const frConfig: LocaleSpecificConfig<DefaultTheme.Config> = {
    title: "Temps passé sur un site - Extension Chrome, Edge et Firefox",
    description: "Voyez combien de temps vous passez sur chaque site. Extension gratuite et open source pour Chrome, Edge et Firefox. Sans compte, données locales.",
    themeConfig: {
        nav: nav(),
        sidebar: sidebar(),
    }
}
