import { mount } from '@vue/test-utils'
import DomainDetailPage from '../src/components/DomainDetailPage.vue'

const sampleData = {
  fqdn: 'neviditelna-univerzita.cz',
  expires_at: '2021-01-15T00:00:00Z',
  events: {
    registered: { timestamp: '2002-01-14T14:56:00Z', registrar_handle: 'REG-CZNIC' },
    transferred: { timestamp: '2010-06-10T10:49:20.614Z', registrar_handle: 'REG-GENREG' },
    updated: { timestamp: '2016-12-27T14:12:25.714Z', registrar_handle: 'REG-GENREG' },
    unregistered: null
  },
  state_flags: {
    flags: [
      { name: 'serverDeleteProhibited', active: true, description: 'Deletion forbidden' },
      { name: 'serverBlocked', active: false, description: 'Administratively blocked' }
    ],
    groups: [['serverBlocked', 'serverDeleteProhibited']]
  },
  owner: {
    handle: 'ARCIKANCLER',
    organization: 'Neviditelná univerzita',
    name: 'Vzoromil Výsměšek',
    publish: { organization: true, name: true }
  },
  administrative_contacts: [
    {
      handle: 'KNIHOVNIK',
      organization: 'Neviditelná univerzita',
      name: 'Knihovník',
      publish: { organization: true, name: true }
    },
    {
      handle: 'MRAKOPLAS',
      organization: 'Neviditelná univerzita',
      name: 'Mrakoplaš',
      publish: { organization: false, name: false }
    }
  ],
  nsset: { handle: 'ZEMEPLOCHA-NSSET', registrar: 'REG-CZNIC', dns: [] },
  keyset: { handle: 'ZEMEPLOCHA-KEYSET', registrar: 'REG-CZNIC', dns_keys: [] }
}

function makeWrapper() {
  return mount(DomainDetailPage, {
    props: { domainData: sampleData },
    attachTo: document.body
  })
}

describe('DomainDetailPage', () => {
  test('renders fqdn', () => {
    const wrapper = makeWrapper()
    expect(wrapper.get('[data-testid="fqdn"]').text()).toBe('neviditelna-univerzita.cz')
  })

  test('AuthInfo Show reveals secret password', async () => {
    const wrapper = makeWrapper()
    const secret = wrapper.get('[data-testid="authinfo-secret"]')
    expect(secret.text()).toContain('••••')

    await wrapper.get('[data-testid="authinfo-show"]').trigger('click')
    expect(wrapper.get('[data-testid="authinfo-secret"]').text()).toContain('correct-horse-battery-staple')
  })

  test('Verbose view toggles state flags rendering', async () => {
    const wrapper = makeWrapper()

    // brief mode: only active flag present
    expect(wrapper.text()).toContain('Deletion forbidden')
    expect(wrapper.text()).not.toContain('Administratively blocked')

    await wrapper.get('[data-testid="verbose-toggle"]').setValue(true)
    expect(wrapper.text()).toContain('Deletion forbidden')
    expect(wrapper.text()).toContain('Administratively blocked')
  })

  test('Administrative contacts are brief by default and detailed in verbose mode', async () => {
    const wrapper = makeWrapper()
    const brief = wrapper.get('[data-testid="admin-contacts-brief"]')

    // brief mode
    expect(brief.text()).toContain('Administrative contacts:')
    expect(brief.text()).toContain('Knihovník:')
    expect(brief.text()).toContain('Mrakoplaš:')
    expect(brief.text()).not.toContain('Organization:')

    // detailed mode
    await wrapper.get('[data-testid="verbose-toggle"]').setValue(true)
    const detailed = wrapper.get('[data-testid="admin-contacts-detailed"]')
    expect(detailed.text()).toContain('Administrative contact:')
    expect(detailed.text()).toContain('Organization:')
    expect(detailed.text()).toContain('Name:')
    expect(wrapper.get('[data-testid="publish-org-KNIHOVNIK"]').classes()).toContain('active')
    expect(wrapper.get('[data-testid="publish-org-MRAKOPLAS"]').classes()).toContain('inactive')
  })
})

