import { mount } from 'svelte'
import './app.css'
import UserApp from './lib/UserApp.svelte'

const app = mount(UserApp, {
  target: /** @type {HTMLElement} */ (document.getElementById('app')),
})

export default app