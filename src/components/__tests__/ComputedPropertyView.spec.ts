import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import ComputedPropertyView from '../ComputedPropertyView.vue'

describe('ComputedPropertyView', () => {
  it('renders initial todo list and hides completed items when toggle is clicked', async () => {
    const wrapper = mount(ComputedPropertyView)

    expect(wrapper.findAll('li')).toHaveLength(3)

    const listItems = wrapper.findAll('li')
    const learnHtmlItem = listItems.find(item => item.text().includes('Learn HTML'))
    const checkbox = learnHtmlItem!.find('input[type="checkbox"]')
    await checkbox.setValue(true)

    expect(wrapper.findAll('li')).toHaveLength(3)

    const toggleButton = wrapper.findAll('button').find(btn => btn.text().includes('Hide Completed'))!
    await toggleButton.trigger('click')

    expect(wrapper.findAll('li')).toHaveLength(2)
    expect(wrapper.text()).not.toContain('Learn HTML')
    expect(wrapper.text()).toContain('Learn JavaScript')
    expect(wrapper.text()).toContain('Learn Vue.js')

    expect(toggleButton.text()).toBe('Show All')
  })

  it('adds a new todo on form submit and clears input', async () => {
    const wrapper = mount(ComputedPropertyView)

    const input = wrapper.find('input[type="text"]')
    const form = wrapper.find('form')

    await input.setValue('Learn TypeScript')
    await form.trigger('submit')

    expect(wrapper.findAll('li')).toHaveLength(4)
    expect(wrapper.text()).toContain('Learn TypeScript')
    expect((input.element as HTMLInputElement).value).toBe('')
  })

  it('removes a todo when clicking X button', async () => {
    const wrapper = mount(ComputedPropertyView)

    const listItems = wrapper.findAll('li')
    const learnHtmlItem = listItems.find(item => item.text().includes('Learn HTML'))
    const removeButton = learnHtmlItem!.findAll('button').find(btn => btn.text() === 'X')!
    await removeButton.trigger('click')

    expect(wrapper.findAll('li')).toHaveLength(2)
    expect(wrapper.text()).not.toContain('Learn HTML')
  })
})
