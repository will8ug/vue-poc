import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import ParentComponentView from '../ParentComponentView.vue'

describe('ParentComponentView', () => {
  it('renders child component correctly', () => {
    const wrapper = mount(ParentComponentView)

    expect(wrapper.find('h2').text()).toBe('Message from parent component')
    expect(wrapper.find('p').text()).toBe(
      'Accessed from a const object: Message from parent component',
    )
  })
})
