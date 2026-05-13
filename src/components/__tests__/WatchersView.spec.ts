import { describe, it, expect, vi, afterEach } from 'vitest'

import { mount } from '@vue/test-utils'
import WatchersView from '../WatchersView.vue'

function createMockFetch(data: { id: number; title: string }) {
  return vi.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(data),
    }),
  )
}

async function flushPromises(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 0))
}

describe('WatchersView', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders initial text correctly', () => {
    vi.stubGlobal('fetch', createMockFetch({ id: 1, title: 'Test' }))
    const wrapper = mount(WatchersView)

    expect(wrapper.find('p').text()).toBe('Todo ID: 1')
    expect(wrapper.find('button').text()).toBe('Fetch Next Todo')
  })

  it('increments todoId on button click after data loads', async () => {
    vi.stubGlobal('fetch', createMockFetch({ id: 1, title: 'Test' }))
    const wrapper = mount(WatchersView)
    await flushPromises()

    await wrapper.find('button').trigger('click')
    expect(wrapper.find('p').text()).toBe('Todo ID: 2')
  })

  it('disables button while loading and re-enables when data arrives', async () => {
    let resolveJson!: (value: unknown) => void
    const jsonPromise = new Promise((resolve) => {
      resolveJson = resolve
    })
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ json: () => jsonPromise })),
    )
    const wrapper = mount(WatchersView)
    await flushPromises()

    const button = wrapper.find('button')
    expect(button.element.disabled).toBe(true)
    expect(wrapper.text()).toContain('Loading...')

    resolveJson({ id: 1, title: 'Test' })
    await flushPromises()

    expect(button.element.disabled).toBe(false)
    expect(wrapper.find('pre').exists()).toBe(true)
    expect(wrapper.text()).not.toContain('Loading...')
  })
})
