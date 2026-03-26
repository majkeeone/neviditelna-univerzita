import { mount } from '@vue/test-utils'
import AppHeader from '../src/components/AppHeader.vue'

describe('UserMenuDropdown', () => {
  test('opens on username click and closes on outside click', async () => {
    const wrapper = mount(AppHeader, {
      props: { user: { name: 'Jan Musílek', role: 'admin' } },
      attachTo: document.body
    })

    expect(wrapper.find('[data-testid="user-menu"]').exists()).toBe(false)

    await wrapper.get('[data-testid="user-button"]').trigger('click')
    expect(wrapper.find('[data-testid="user-menu"]').exists()).toBe(true)

    document.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await wrapper.vm.$nextTick()

    expect(wrapper.find('[data-testid="user-menu"]').exists()).toBe(false)
  })
})

