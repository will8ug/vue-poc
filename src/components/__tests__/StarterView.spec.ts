import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import StarterView from '../StarterView.vue'

describe('Starter', () => {
  it('renders properly', () => {
    const wrapper = mount(StarterView)
    expect(wrapper.text()).toContain('Hello Vue!')
    expect(wrapper.text()).toContain('Count is: 0')
  })
})
