import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import EventListenerView from '../EventListenerView.vue'

describe('EventListenerView', () => {
  it('renders button with initial count', () => {
    const wrapper = mount(EventListenerView)
    expect(wrapper.find('button').text()).toContain('Count is: 0')
  })

  it('decrements count on button click', async () => {
    const wrapper = mount(EventListenerView)
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('button').text()).toContain('Count is: -1')
  })
})
