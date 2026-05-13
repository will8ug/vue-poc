import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import TemplateRefView from '../TemplateRefView.vue'

describe('TemplateRefView', () => {
  it('replaces initial text and applies highlighted class on mount', () => {
    const wrapper = mount(TemplateRefView)

    const p = wrapper.find('p')
    expect(p.text()).toBe('Hey there!')
    expect(p.classes()).toContain('highlighted')
  })
})