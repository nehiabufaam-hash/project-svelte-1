import { mount } from 'svelte'
import './app.css'
import GlobalCounterApp from './lib/GlobalCounterApp.svelte'

const app = mount(GlobalCounterApp, {
  target: /** @type {HTMLElement} */ (document.getElementById('app')),
})

export default app