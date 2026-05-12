import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import AttributeBindingView from '../AttributeBindingView.vue'

describe('AttributeBindingView', () => {
  it('renders with correct class binding', () => {
    const wrapper = mount(AttributeBindingView)
    expect(wrapper.find('h1').classes()).toContain('title')
  })
})
