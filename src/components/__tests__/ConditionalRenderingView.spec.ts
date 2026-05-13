import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import ConditionalRenderingView from '../ConditionalRenderingView.vue'

describe('ConditionalRenderingView', () => {
  it('renders Vue is awesome message initially', () => {
    const wrapper = mount(ConditionalRenderingView)
    expect(wrapper.find('h1').text()).toBe('Vue is awesome!')
  })

  it('toggles message on button click', async () => {
    const wrapper = mount(ConditionalRenderingView)
    await wrapper.find('button').trigger('click')
    expect(wrapper.find('h1').text()).toBe('Oh no!')
  })
})
