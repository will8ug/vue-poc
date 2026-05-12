import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import FormBindingView from '../FormBindingView.vue'

describe('FormBindingView', () => {
  it('renders input and paragraph', () => {
    const wrapper = mount(FormBindingView)
    expect(wrapper.find('input').exists()).toBe(true)
    expect(wrapper.find('p').exists()).toBe(true)
  })

  it('updates text on input', async () => {
    const wrapper = mount(FormBindingView)
    const input = wrapper.find('input')
    await input.setValue('Hello')
    expect(wrapper.find('p').text()).toBe('Hello')
  })
})
