import { defineConfig } from 'vitepress'
import process from 'node:process'

function rewriteProjectPage(source: string): string | undefined {
  const match = source.match(/^projects\/([^/]+)\/(en|pt-BR)\/(.+)$/)
  return match ? `${match[2]}/mods/${match[1]}/${match[3]}` : undefined
}

function translatedPath(relativePath: string, locale: string): string | undefined {
  const projectPage = relativePath.match(/^projects\/([^/]+)\/(en|pt-BR)\/(.+?)(?:\.md)?$/)
  if (projectPage) {
    const [, project, , page] = projectPage
    return `/${locale}/mods/${project}/${page === 'index' ? '' : page.replace(/\/index$/, '/')}`
  }

  const rewrittenProjectPage = relativePath.match(/^(?:en|pt-BR)\/mods\/([^/]+)\/(.+?)(?:\.md)?$/)
  if (rewrittenProjectPage) {
    const [, project, page] = rewrittenProjectPage
    return `/${locale}/mods/${project}/${page === 'index' ? '' : page.replace(/\/index$/, '/')}`
  }

  if (relativePath === 'index.md' || relativePath === 'en/index.md' || relativePath === 'pt-BR/index.md') {
    return locale === 'en' ? '/en/' : '/pt-BR/'
  }
  if (relativePath === 'en/mods/index.md' || relativePath === 'pt-BR/mods/index.md') {
    return locale === 'en' ? '/en/mods/' : '/pt-BR/mods/'
  }

  return locale === 'en' ? '/en/' : '/pt-BR/'
}

export default defineConfig({
  title: 'Radaeli Mods',
  description: 'Player guides and technical documentation for Radaeli Minecraft mods.',
  lang: 'en-US',
  base: process.env.VITEPRESS_BASE ?? '/',
  srcDir: 'src',
  cleanUrls: true,
  head: [
    ['script', { async: '', src: 'https://www.googletagmanager.com/gtag/js?id=G-7K4NV92DSN' }],
    ['script', {}, `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-7K4NV92DSN');
    `]
  ],
  rewrites: (source) => rewriteProjectPage(source) ?? source,
  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Radaeli Mods',
      description: 'Player guides and technical documentation for Radaeli Minecraft mods.',
      themeConfig: {
        nav: [
          {
            text: 'Mods',
            items: [
              { text: 'Project catalog', link: '/en/mods/' },
              { text: 'Better Radio', link: '/en/mods/better-radio/' },
              { text: 'Easy Block Palettes', link: '/en/mods/easy-block-palettes/' },
              { text: 'R-Ui Lib', link: '/en/mods/r-ui-lib/' },
              { text: 'Aeronautics: Fly by Instruments', link: '/en/mods/fly-by-instruments/' },
              { text: 'Create Aeronautics: More Gyroscopes', link: '/en/mods/create-more-gyroscopes/' },
              { text: 'Create: On Demand', link: '/en/mods/create-on-demand/' },
              { text: 'Create: Aeronautics Easy Pressure Curve', link: '/en/mods/create-aeronautics-easy-pressure-curve/' },
              { text: 'Create: Copycat Replace!', link: '/en/mods/copycat-replace/' },
              { text: 'Vertical Trapdoors', link: '/en/mods/vertical-trapdoors/' },
              { text: 'Grates and Crates', link: '/en/mods/copycat-grate/' },
              { text: 'Hotbar Locker', link: '/en/mods/hotbar-locker/' },
              { text: 'Sophisticated Backpacks - Digital Storages Expansion - 0.10.0', link: '/en/mods/sophisticated-backpack-is-addon/' }
            ]
          }
        ],
        sidebar: {
          '/en/mods/easy-block-palettes/': [
            { text: 'Easy Block Palettes - 0.1.0', items: [
              { text: 'Overview', link: '/en/mods/easy-block-palettes/' },
              { text: 'Changelog', link: '/en/mods/easy-block-palettes/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/easy-block-palettes/player/' },
              { text: 'Palette editor', link: '/en/mods/easy-block-palettes/player/palette-editor' },
              { text: 'Configuration', link: '/en/mods/easy-block-palettes/player/configuration' }
            ] }
          ],
          '/en/mods/better-radio/': [
            { text: 'Better Radio - 0.3.1', items: [
              { text: 'Overview', link: '/en/mods/better-radio/' },
              { text: 'Changelog', link: '/en/mods/better-radio/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/better-radio/player/' },
              { text: 'Configuration', link: '/en/mods/better-radio/player/configuration' }
            ] }
          ],
          '/en/mods/copycat-grate/': [
            { text: 'Grates and Crates - 0.4.0', items: [
              { text: 'Overview', link: '/en/mods/copycat-grate/' },
              { text: 'Changelog', link: '/en/mods/copycat-grate/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/copycat-grate/player/' },
              { text: 'Copycats and slabs', link: '/en/mods/copycat-grate/player/copycats' },
              { text: 'Configuration', link: '/en/mods/copycat-grate/player/configuration' }
            ] }
          ],
          '/en/mods/vertical-trapdoors/': [
            { text: 'Vertical Trapdoors - 0.2.0', items: [
              { text: 'Overview', link: '/en/mods/vertical-trapdoors/' },
              { text: 'Changelog', link: '/en/mods/vertical-trapdoors/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/vertical-trapdoors/player/' },
              { text: 'Configuration', link: '/en/mods/vertical-trapdoors/player/configuration' }
            ] }
          ],
          '/en/mods/roadweaver-tectonic3/': [
            { text: 'RoadWeaver - 2.4.1-1.21.1', items: [{ text: 'Overview', link: '/en/mods/roadweaver-tectonic3/' }, { text: 'Changelog', link: '/en/mods/roadweaver-tectonic3/changelog' }] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/roadweaver-tectonic3/player/' },
              { text: 'Configuration', link: '/en/mods/roadweaver-tectonic3/player/configuration' }
            ] }
          ],
          '/en/mods/r-ui-lib/': [
            { text: 'R-Ui Lib - 0.13.0', items: [
              { text: 'Overview', link: '/en/mods/r-ui-lib/' },
              { text: 'Changelog', link: '/en/mods/r-ui-lib/changelog' }
            ] },
            { text: 'For players', items: [{ text: 'Install and requirements', link: '/en/mods/r-ui-lib/player/' }] },
            {
              text: 'For developers',
              items: [
                { text: 'Integration', link: '/en/mods/r-ui-lib/technical/integration' },
                { text: 'Components and themes', link: '/en/mods/r-ui-lib/technical/components-and-themes' },
                { text: 'Component examples', link: '/en/mods/r-ui-lib/technical/component-examples' },
                { text: 'Playground', link: '/en/mods/r-ui-lib/technical/playground' },
                { text: 'Loaders and validation', link: '/en/mods/r-ui-lib/technical/loaders-and-validation' }
              ]
            },
          ],
          '/en/mods/fly-by-instruments/': [
            { text: 'Aeronautics: Fly by Instruments - 0.5.0-beta.6', items: [
              { text: 'Overview', link: '/en/mods/fly-by-instruments/' },
              { text: 'Changelog', link: '/en/mods/fly-by-instruments/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/fly-by-instruments/player/' },
              { text: 'Aircraft systems', link: '/en/mods/fly-by-instruments/player/aircraft-systems' },
              { text: 'Display Link', link: '/en/mods/fly-by-instruments/player/display-link' },
              { text: 'Ponder tutorials', link: '/en/mods/fly-by-instruments/player/ponder' },
              { text: 'Attitude instruments', link: '/en/mods/fly-by-instruments/player/attitude-instruments' },
              { text: 'Sensors', link: '/en/mods/fly-by-instruments/player/sensors' },
              { text: 'Avionics Computer and GPWS', link: '/en/mods/fly-by-instruments/player/avionics-computer' },
              { text: 'Modular Table', link: '/en/mods/fly-by-instruments/player/modular-table' },
              { text: 'Avionics Wire', link: '/en/mods/fly-by-instruments/player/avionics-network' },
              { text: 'Computer Craft', link: '/en/mods/fly-by-instruments/player/computer-craft' },
              { text: 'Configuration', link: '/en/mods/fly-by-instruments/player/configuration' }
            ] },
            { text: 'For developers', items: [{ text: 'Development setup', link: '/en/mods/fly-by-instruments/technical/development' }] }
          ],
          '/en/mods/copycat-replace/': [
            { text: 'Create: Copycat Replace! - 0.4.1', items: [
              { text: 'Overview', link: '/en/mods/copycat-replace/' },
              { text: 'Changelog', link: '/en/mods/copycat-replace/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/copycat-replace/player/' },
              { text: 'Connected materials', link: '/en/mods/copycat-replace/player/connected-materials' },
              { text: 'Configuration', link: '/en/mods/copycat-replace/player/configuration' }
            ] }
          ],
          '/en/mods/hotbar-locker/': [
            { text: 'Hotbar Locker - 0.5.0', items: [
              { text: 'Overview', link: '/en/mods/hotbar-locker/' },
              { text: 'Changelog', link: '/en/mods/hotbar-locker/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/hotbar-locker/player/' },
              { text: 'Configuration', link: '/en/mods/hotbar-locker/player/configuration' }
            ] }
          ],
          '/en/mods/create-aeronautics-easy-pressure-curve/': [
            { text: 'Create: Aeronautics Easy Pressure Curve - 0.1.0', items: [
              { text: 'Overview', link: '/en/mods/create-aeronautics-easy-pressure-curve/' },
              { text: 'Changelog', link: '/en/mods/create-aeronautics-easy-pressure-curve/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/create-aeronautics-easy-pressure-curve/player/' },
              { text: 'Configuration', link: '/en/mods/create-aeronautics-easy-pressure-curve/player/configuration' }
            ] },
            { text: 'For developers', items: [
              { text: 'Developer API', link: '/en/mods/create-aeronautics-easy-pressure-curve/technical/api' }
            ] }
          ],
          '/en/mods/create-more-gyroscopes/': [
            { text: 'Create Aeronautics: More Gyroscopes - 0.1.0-beta.1', items: [
              { text: 'Overview', link: '/en/mods/create-more-gyroscopes/' },
              { text: 'Changelog', link: '/en/mods/create-more-gyroscopes/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/create-more-gyroscopes/player/' },
              { text: 'Gyroscopes', link: '/en/mods/create-more-gyroscopes/player/gyroscopes' },
              { text: 'Gyro Controller', link: '/en/mods/create-more-gyroscopes/player/gyro-controller' },
              { text: 'Configuration', link: '/en/mods/create-more-gyroscopes/player/configuration' }
            ] }
          ],
          '/en/mods/create-on-demand/': [
            { text: 'Create: On Demand - 0.1.1', items: [
              { text: 'Overview', link: '/en/mods/create-on-demand/' },
              { text: 'Changelog', link: '/en/mods/create-on-demand/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/create-on-demand/player/' },
              { text: 'Configuration', link: '/en/mods/create-on-demand/player/configuration' }
            ] }
          ],
          '/en/mods/sophisticated-backpack-is-addon/': [
            { text: 'Sophisticated Backpacks - Digital Storages Expansion - 0.10.0', items: [
              { text: 'Overview', link: '/en/mods/sophisticated-backpack-is-addon/' },
              { text: 'Changelog', link: '/en/mods/sophisticated-backpack-is-addon/changelog' }
            ] },
            { text: 'For players', items: [
              { text: 'Install and use', link: '/en/mods/sophisticated-backpack-is-addon/player/' },
              { text: 'Linking', link: '/en/mods/sophisticated-backpack-is-addon/player/linking' },
              { text: 'Filters and source priority', link: '/en/mods/sophisticated-backpack-is-addon/player/filters' },
              { text: 'Upgrade catalog', link: '/en/mods/sophisticated-backpack-is-addon/player/upgrades' },
              { text: 'Remote Crafting', link: '/en/mods/sophisticated-backpack-is-addon/player/crafting' },
              { text: 'Remote Terminal', link: '/en/mods/sophisticated-backpack-is-addon/player/terminal' },
              { text: 'Configuration', link: '/en/mods/sophisticated-backpack-is-addon/player/configuration' }
            ] },
            { text: 'For developers', items: [
              { text: 'Build and artifact checks', link: '/en/mods/sophisticated-backpack-is-addon/technical/development' },
              { text: 'Media kit renderer', link: '/en/mods/sophisticated-backpack-is-addon/technical/media-kit' }
            ] }
          ]
        },
      }
    },
    'pt-BR': {
      label: 'Português (Brasil)',
      lang: 'pt-BR',
      link: '/pt-BR/',
      title: 'Radaeli Mods',
      description: 'Guias para jogadores e documentação técnica dos mods de Minecraft do Radaeli.',
      themeConfig: {
        nav: [
          {
            text: 'Mods',
            items: [
              { text: 'Catálogo de projetos', link: '/pt-BR/mods/' },
              { text: 'Better Radio', link: '/pt-BR/mods/better-radio/' },
              { text: 'Easy Block Palettes', link: '/pt-BR/mods/easy-block-palettes/' },
              { text: 'R-Ui Lib', link: '/pt-BR/mods/r-ui-lib/' },
              { text: 'Aeronautics: Fly by Instruments', link: '/pt-BR/mods/fly-by-instruments/' },
              { text: 'Create Aeronautics: More Gyroscopes', link: '/pt-BR/mods/create-more-gyroscopes/' },
              { text: 'Create: On Demand', link: '/pt-BR/mods/create-on-demand/' },
              { text: 'Create: Aeronautics Easy Pressure Curve', link: '/pt-BR/mods/create-aeronautics-easy-pressure-curve/' },
              { text: 'Create: Copycat Replace!', link: '/pt-BR/mods/copycat-replace/' },
              { text: 'Vertical Trapdoors', link: '/pt-BR/mods/vertical-trapdoors/' },
              { text: 'Grates and Crates', link: '/pt-BR/mods/copycat-grate/' },
              { text: 'Hotbar Locker', link: '/pt-BR/mods/hotbar-locker/' },
              { text: 'Sophisticated Backpacks - Digital Storages Expansion - 0.10.0', link: '/pt-BR/mods/sophisticated-backpack-is-addon/' }
            ]
          }
        ],
        sidebar: {
          '/pt-BR/mods/easy-block-palettes/': [
            { text: 'Easy Block Palettes - 0.1.0', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/easy-block-palettes/' },
              { text: 'Changelog', link: '/pt-BR/mods/easy-block-palettes/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/easy-block-palettes/player/' },
              { text: 'Editor de paletas', link: '/pt-BR/mods/easy-block-palettes/player/palette-editor' },
              { text: 'Configurações', link: '/pt-BR/mods/easy-block-palettes/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/better-radio/': [
            { text: 'Better Radio - 0.3.1', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/better-radio/' },
              { text: 'Changelog', link: '/pt-BR/mods/better-radio/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/better-radio/player/' },
              { text: 'Configurações', link: '/pt-BR/mods/better-radio/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/copycat-grate/': [
            { text: 'Grates and Crates - 0.4.0', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/copycat-grate/' },
              { text: 'Changelog', link: '/pt-BR/mods/copycat-grate/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/copycat-grate/player/' },
              { text: 'Copycats e lajes', link: '/pt-BR/mods/copycat-grate/player/copycats' },
              { text: 'Configurações', link: '/pt-BR/mods/copycat-grate/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/vertical-trapdoors/': [
            { text: 'Vertical Trapdoors - 0.2.0', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/vertical-trapdoors/' },
              { text: 'Changelog', link: '/pt-BR/mods/vertical-trapdoors/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/vertical-trapdoors/player/' },
              { text: 'Configurações', link: '/pt-BR/mods/vertical-trapdoors/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/roadweaver-tectonic3/': [
            { text: 'RoadWeaver - 2.4.1-1.21.1', items: [{ text: 'Visão geral', link: '/pt-BR/mods/roadweaver-tectonic3/' }, { text: 'Changelog', link: '/pt-BR/mods/roadweaver-tectonic3/changelog' }] },
            { text: 'Para jogadores', items: [
              { text: 'Instalar e usar', link: '/pt-BR/mods/roadweaver-tectonic3/player/' },
              { text: 'Configurações', link: '/pt-BR/mods/roadweaver-tectonic3/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/r-ui-lib/': [
            { text: 'R-Ui Lib - 0.13.0', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/r-ui-lib/' },
              { text: 'Changelog', link: '/pt-BR/mods/r-ui-lib/changelog' }
            ] },
            { text: 'Para jogadores', items: [{ text: 'Instalação e requisitos', link: '/pt-BR/mods/r-ui-lib/player/' }] },
            {
              text: 'Para desenvolvedores',
              items: [
                { text: 'Integração', link: '/pt-BR/mods/r-ui-lib/technical/integration' },
                { text: 'Componentes e temas', link: '/pt-BR/mods/r-ui-lib/technical/components-and-themes' },
                { text: 'Exemplos de componentes', link: '/pt-BR/mods/r-ui-lib/technical/component-examples' },
                { text: 'Playground', link: '/pt-BR/mods/r-ui-lib/technical/playground' },
                { text: 'Loaders e validação', link: '/pt-BR/mods/r-ui-lib/technical/loaders-and-validation' }
              ]
            },
          ],
          '/pt-BR/mods/fly-by-instruments/': [
            { text: 'Aeronautics: Fly by Instruments - 0.5.0-beta.6', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/fly-by-instruments/' },
              { text: 'Changelog', link: '/pt-BR/mods/fly-by-instruments/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/fly-by-instruments/player/' },
              { text: 'Sistemas da aeronave', link: '/pt-BR/mods/fly-by-instruments/player/aircraft-systems' },
              { text: 'Display Link', link: '/pt-BR/mods/fly-by-instruments/player/display-link' },
              { text: 'Tutoriais Ponder', link: '/pt-BR/mods/fly-by-instruments/player/ponder' },
              { text: 'Instrumentos de atitude', link: '/pt-BR/mods/fly-by-instruments/player/attitude-instruments' },
              { text: 'Sensors', link: '/pt-BR/mods/fly-by-instruments/player/sensors' },
              { text: 'Avionics Computer e GPWS', link: '/pt-BR/mods/fly-by-instruments/player/avionics-computer' },
              { text: 'Modular Table', link: '/pt-BR/mods/fly-by-instruments/player/modular-table' },
              { text: 'Avionics Wire', link: '/pt-BR/mods/fly-by-instruments/player/avionics-network' },
              { text: 'Computer Craft', link: '/pt-BR/mods/fly-by-instruments/player/computer-craft' },
              { text: 'Configurações', link: '/pt-BR/mods/fly-by-instruments/player/configuration' }
            ] },
            { text: 'Para desenvolvedores', items: [{ text: 'Ambiente de desenvolvimento', link: '/pt-BR/mods/fly-by-instruments/technical/development' }] }
          ],
          '/pt-BR/mods/copycat-replace/': [
            { text: 'Create: Copycat Replace! - 0.4.1', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/copycat-replace/' },
              { text: 'Changelog', link: '/pt-BR/mods/copycat-replace/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/copycat-replace/player/' },
              { text: 'Materiais conectados', link: '/pt-BR/mods/copycat-replace/player/connected-materials' },
              { text: 'Configurações', link: '/pt-BR/mods/copycat-replace/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/hotbar-locker/': [
            { text: 'Hotbar Locker - 0.5.0', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/hotbar-locker/' },
              { text: 'Changelog', link: '/pt-BR/mods/hotbar-locker/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/hotbar-locker/player/' },
              { text: 'Configurações', link: '/pt-BR/mods/hotbar-locker/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/create-aeronautics-easy-pressure-curve/': [
            { text: 'Create: Aeronautics Easy Pressure Curve - 0.1.0', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/create-aeronautics-easy-pressure-curve/' },
              { text: 'Changelog', link: '/pt-BR/mods/create-aeronautics-easy-pressure-curve/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/create-aeronautics-easy-pressure-curve/player/' },
              { text: 'Configurações', link: '/pt-BR/mods/create-aeronautics-easy-pressure-curve/player/configuration' }
            ] },
            { text: 'Para desenvolvedores', items: [
              { text: 'API para desenvolvedores', link: '/pt-BR/mods/create-aeronautics-easy-pressure-curve/technical/api' }
            ] }
          ],
          '/pt-BR/mods/create-more-gyroscopes/': [
            { text: 'Create Aeronautics: More Gyroscopes - 0.1.0-beta.1', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/create-more-gyroscopes/' },
              { text: 'Changelog', link: '/pt-BR/mods/create-more-gyroscopes/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/create-more-gyroscopes/player/' },
              { text: 'Giroscópios', link: '/pt-BR/mods/create-more-gyroscopes/player/gyroscopes' },
              { text: 'Controlador de Giroscópios', link: '/pt-BR/mods/create-more-gyroscopes/player/gyro-controller' },
              { text: 'Configurações', link: '/pt-BR/mods/create-more-gyroscopes/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/create-on-demand/': [
            { text: 'Create: On Demand - 0.1.1', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/create-on-demand/' },
              { text: 'Changelog', link: '/pt-BR/mods/create-on-demand/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/create-on-demand/player/' },
              { text: 'Configurações', link: '/pt-BR/mods/create-on-demand/player/configuration' }
            ] }
          ],
          '/pt-BR/mods/sophisticated-backpack-is-addon/': [
            { text: 'Sophisticated Backpacks - Digital Storages Expansion - 0.10.0', items: [
              { text: 'Visão geral', link: '/pt-BR/mods/sophisticated-backpack-is-addon/' },
              { text: 'Changelog', link: '/pt-BR/mods/sophisticated-backpack-is-addon/changelog' }
            ] },
            { text: 'Para jogadores', items: [
              { text: 'Instalação e uso', link: '/pt-BR/mods/sophisticated-backpack-is-addon/player/' },
              { text: 'Vínculo', link: '/pt-BR/mods/sophisticated-backpack-is-addon/player/linking' },
              { text: 'Filtros e prioridade de origem', link: '/pt-BR/mods/sophisticated-backpack-is-addon/player/filters' },
              { text: 'Catálogo de upgrades', link: '/pt-BR/mods/sophisticated-backpack-is-addon/player/upgrades' },
              { text: 'Remote Crafting', link: '/pt-BR/mods/sophisticated-backpack-is-addon/player/crafting' },
              { text: 'Remote Terminal', link: '/pt-BR/mods/sophisticated-backpack-is-addon/player/terminal' },
              { text: 'Configurações', link: '/pt-BR/mods/sophisticated-backpack-is-addon/player/configuration' }
            ] },
            { text: 'Para desenvolvedores', items: [
              { text: 'Build e verificação do artefato', link: '/pt-BR/mods/sophisticated-backpack-is-addon/technical/development' },
              { text: 'Renderizador de media kit', link: '/pt-BR/mods/sophisticated-backpack-is-addon/technical/media-kit' }
            ] }
          ]
        },
      }
    }
  },
  themeConfig: {
    i18nRouting: (_data, route, targetLocale) => translatedPath(route.data.relativePath, targetLocale === 'root' ? 'en' : targetLocale),
    search: {
      provider: 'local',
      options: {
        locales: {
          'pt-BR': {
            translations: {
              button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
              modal: {
                displayDetails: 'Exibir lista detalhada',
                resetButtonTitle: 'Limpar busca',
                backButtonTitle: 'Fechar busca',
                noResultsText: 'Nenhum resultado',
                footer: {
                  selectText: 'selecionar',
                  selectKeyAriaLabel: 'Enter',
                  navigateText: 'navegar',
                  navigateUpKeyAriaLabel: 'Seta para cima',
                  navigateDownKeyAriaLabel: 'Seta para baixo',
                  closeText: 'fechar',
                  closeKeyAriaLabel: 'Esc'
                }
              }
            }
          }
        }
      }
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/radaelilucca' }],
    footer: {
      message: "Official document for Radaeli's Minecraft Projects.",
      copyright: 'Project names and trademarks belong to their respective owners.'
    }
  }
})
