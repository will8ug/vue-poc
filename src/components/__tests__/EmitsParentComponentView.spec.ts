import { describe, it, expect } from 'vitest'

import { flushPromises, mount } from '@vue/test-utils'
import EmitsParentComponentView from '../EmitsParentComponentView.vue'

describe('EmitParentComponentView', () => {
  it('Should render emitted child message correctly', async () => {
    const wrapper = mount(EmitsParentComponentView)
    // await wrapper.vm.$nextTick()   // also works
    await flushPromises()

    expect(wrapper.find('h2').text()).toBe('Child Component')
    expect(wrapper.find('p').text()).toBe('Hello from child')
  })
})
