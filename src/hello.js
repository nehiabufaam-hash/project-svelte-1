import { mount } from 'svelte'
import './app.css'
import App from './App.svelte'
import HelloSvelte from './lib/HelloSvelte.svelte'

const app = mount(HelloSvelte, {
  target: /** @type {HTMLElement} */ (document.getElementById('app')),
})

export default app
