import { mount } from 'svelte'
import './app.css'
import TodoApp from './lib/TodoApp.svelte';

const app = mount(TodoApp, {
  target: /** @type {HTMLElement} */ (document.getElementById('app')),
})

export default app