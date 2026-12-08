import { sanityFetch } from '/lib/sanity.js'
import { ALL_INITIATIVES } from '/lib/queries.js'

const LABELS = {
  aft: {
    about: 'About',
    initiatives: 'Initiatives',
    team: 'Team',
    contact: 'Contact',
  },
  rolodex: {
    about: 'Index',
    initiatives: 'Archive',
    team: 'Contributors',
    contact: 'Colophon',
  },
}

const HREFS = {
  about: '/index.html',
  initiatives: '/initiatives',
  team: '/team',
  contact: '/contact',
}

const CARET = `
  <svg class="caret" width="11" height="7" viewBox="0 0 11 7" aria-hidden="true">
    <path d="M1.5 1.5 5.5 5.5 9.5 1.5" fill="none" stroke="currentColor"
          stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
  </svg>`

class Nav extends HTMLElement {
  static observedAttributes = ['site', 'active']

  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    this.open = false
    this.initiatives = []
    this._onOutsideClick = this._onOutsideClick.bind(this)
    this._onKeydown = this._onKeydown.bind(this)
  }

  connectedCallback() {
    this.render()
    document.addEventListener('click', this._onOutsideClick)
    document.addEventListener('keydown', this._onKeydown)

    this._loadInitiatives()
  }

  async _loadInitiatives() {
    try {
      this.initiatives = (await sanityFetch(ALL_INITIATIVES)) || []
      this.render()
    } catch (err) {
      console.error('Could not load initiatives', err)
    }
  }

  disconnectedCallback() {
    document.removeEventListener('click', this._onOutsideClick)
    document.removeEventListener('keydown', this._onKeydown)
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render()
  }

  _onOutsideClick(event) {
    if (event.composedPath().includes(this)) return
    this.setOpen(false)
  }

  _onKeydown(event) {
    if (event.key !== 'Escape' || !this.open) return
    this.setOpen(false)
    this.shadowRoot.querySelector('#initiatives')?.focus()
  }

  setOpen(next) {
    this.open = next
    const trigger = this.shadowRoot.querySelector('#initiatives')
    const panel = this.shadowRoot.querySelector('#panel')
    trigger?.setAttribute('aria-expanded', String(next))
    if (panel) panel.hidden = !next
  }

  _section() {
    const path = location.pathname
    if (path.startsWith('/initiatives')) return 'initiatives'
    if (path.startsWith('/team')) return 'team'
    if (path.startsWith('/contact')) return 'contact'
    return 'about'
  }

  _currentSlug() {
    const params = new URLSearchParams(location.search)
    const fromQuery = params.get('slug')
    if (fromQuery) return fromQuery

    const parts = location.pathname.split('/').filter(Boolean)
    if (parts[0] !== 'initiatives') return ''

    const last = (parts[1] || '').replace(/\.html$/, '')
    return last === 'detail' ? '' : last
  }

  render() {
    const site = this.getAttribute('site') || 'aft'
    const active = this.getAttribute('active') || this._section()
    const labels = LABELS[site] || LABELS.aft
    const currentSlug = this._currentSlug()
    const hasInitiatives = this.initiatives.length > 0
    const isCurrent = active === 'initiatives'

    const link = (id) => `
      <a id="${id}" href="${HREFS[id]}" data-nav="${id}"
         ${active === id ? 'aria-current="page"' : ''}>${labels[id]}</a>`

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          position: fixed;
          inset: 0;
          z-index: 100;
          display: block;
          pointer-events: none;
          color: var(--black);
          --nav-accent: var(--accent, #2ec223);
        }

        #nav {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }

        #top, #bottom { height: 12vh; }

        #top {
          background-image: linear-gradient(to bottom,
            rgb(246 236 255 / 100%), rgb(246 236 255 / 0%));
        }

        #bottom {
          background-image: linear-gradient(to bottom,
            rgb(230 245 196 / 0%), rgb(230 245 196 / 100%));
        }

        a, button {
          pointer-events: auto;
          font-family: var(--h3-font-family, system-ui);
          font-size: var(--h3-font-size, 1.5rem);
          font-weight: var(--h3-font-weight, 400);
          color: inherit;
          text-decoration: none;
          transition: color 140ms ease;
        }

        #initiatives {
          pointer-events: auto;
          color: inherit;
          padding: 0.35em 0.9em;
          transition: color 140ms ease, background-size 460ms ease;
        }

        @media (hover: hover) {
          a:hover,
          button:hover,
          a[aria-current="page"],
          button[aria-current="true"] {
            color: var(--nav-accent);
          }

          #initiatives:hover,
          #initiatives[aria-current="true"],
          #initiatives[aria-expanded="true"] {
            color: var(--nav-accent);
          }
        }
          
        button {
          display: inline-flex;
          align-items: center;
          gap: 0.4em;
          background-color: transparent;
          appearance: none;
          -webkit-appearance: none;
          border: 0;
          padding: 0;
          cursor: pointer;
          line-height: inherit;
        }

        a:focus-visible,
        button:focus-visible {
          outline: 2px solid var(--nav-accent);
          outline-offset: 4px;
          border-radius: 2px;
        }

        /* corners */
        #about  { position: absolute; top: 1vh; left: 1vw; }
        #team   { position: absolute; bottom: 1vh; left: 1vw; }
        #contact{ position: absolute; bottom: 1vh; right: 1vw; }
        #wrap {
          position: absolute;
          top: calc(1vh - 0.35em);
          right: calc(1vw - 0.9em);
          text-align: right;
        }
        /* caret */
        .caret { transition: transform 180ms ease; }
        button[aria-expanded="true"] .caret { transform: rotate(180deg); }

        #panel {
          pointer-events: auto;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.25em;
          margin-top: 0.6em;
          list-style: none;
          padding: 0;
        }

        /* dropdown */
        #panel a {
          font-size: calc(var(--h3-font-size, 1.5rem) * 0.72);
          display: inline-block;
          padding: 0.35em 1.9em;
          background-image: radial-gradient(
            ellipse at center,
            rgba(255, 255, 255, 0.95) 0%,
            rgba(255, 255, 255, 0.75) 40%,
            rgba(255, 255, 255, 0) 70%
          );
          background-repeat: no-repeat;
          background-position: center;
          background-size: 0% 0%;
          transition: color 140ms ease, background-size 460ms ease;
        }

        @media (hover: hover) {
            #panel a:hover,
            #panel a[aria-current="page"] {
              color: var(--nav-accent);
              background-size: 100% 100%;
            }
        }

        #panel[hidden] { display: none; }

        @media (prefers-reduced-motion: reduce) {
          a, button, .caret { transition: none; }
        }
      </style>

      <div id="nav">
        <div id="top"></div>
        <div id="bottom"></div>

        ${link('about')}
        ${link('team')}
        ${link('contact')}

        <div id="wrap">
          ${hasInitiatives
        ? `
            <button id="initiatives" type="button"
                    aria-expanded="false" aria-controls="panel"
                    ${isCurrent ? 'aria-current="true"' : ''}>
              ${labels.initiatives}${CARET}
            </button>
            <ul id="panel" hidden>
                ${this.initiatives.map((i) => `<li><a href="/initiatives/${i.slug}"
                        ${i.slug === currentSlug ? 'aria-current="page"' : ''}>${i.title}</a></li>`).join('')}
                </ul>`
        : `
            <a href="${HREFS.initiatives}"
               ${isCurrent ? 'aria-current="page"' : ''}>${labels.initiatives}</a>`}
        </div>
      </div>
    `

    this.shadowRoot
      .querySelector('#initiatives')
      ?.addEventListener('click', () => this.setOpen(!this.open))

    if (this.open) this.setOpen(true)
  }
}

customElements.define('nav-component', Nav)