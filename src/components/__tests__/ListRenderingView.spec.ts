import { describe, it, expect } from 'vitest'

import { mount } from '@vue/test-utils'
import ListRenderingView from '../ListRenderingView.vue'

describe('ListRenderingView', () => {
  it('renders initial todo list', () => {
    const wrapper = mount(ListRenderingView)
    expect(wrapper.findAll('li')).toHaveLength(3)
    expect(wrapper.text()).toContain('Learn HTML')
    expect(wrapper.text()).toContain('Learn JavaScript')
    expect(wrapper.text()).toContain('Learn Vue.js')
  })

  it('adds a new todo on form submit', async () => {
    const wrapper = mount(ListRenderingView)
    const input = wrapper.find('input')
    const form = wrapper.find('form')

    await input.setValue('Learn TypeScript')
    await form.trigger('submit')

    const listItems = wrapper.findAll('li')
    expect(listItems).toHaveLength(4)

    const lastTodo = listItems[listItems.length - 1]
    expect(lastTodo?.text()).toContain('Learn TypeScript')
  })

  it('removes a todo when clicking X button', async () => {
    const wrapper = mount(ListRenderingView)

    const listItems = wrapper.findAll('li')
    const learnHtmlItem = listItems.find(item => item.text().includes('Learn HTML'))
    expect(learnHtmlItem?.exists()).toBe(true)
    const removeButton = learnHtmlItem?.find('button')
    await removeButton?.trigger('click')

    expect(wrapper.findAll('li')).toHaveLength(2)
    expect(wrapper.text()).not.toContain('Learn HTML')

    expect(wrapper.text()).toContain('Learn JavaScript')
    expect(wrapper.text()).toContain('Learn Vue.js')
  })
})
