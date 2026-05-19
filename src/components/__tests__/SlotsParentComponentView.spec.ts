import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import SlotsParentComponentView from '@/components/SlotsParentComponentView.vue'

describe('SlotParentComponentView', () => {
  it('Should render children', () => {
    const wrapper = mount(SlotsParentComponentView)

    expect(wrapper.text()).toBe('Message from parent component')
  })
})
