import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import Starter from '../Starter.vue'

describe('Starter', () => {
  it('renders properly', () => {
    const wrapper = mount(Starter)
    expect(wrapper.text()).toContain('Hello Vue!')
    expect(wrapper.text()).toContain('Count is: 0')
  })
})
