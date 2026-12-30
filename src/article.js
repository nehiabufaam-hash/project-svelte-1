import { mount } from 'svelte'
import './app.css'
import Article from './lib/Article.svelte'

const app = mount(Article, {
  target: /** @type {HTMLElement} */ (document.getElementById('app')),
})

export default app