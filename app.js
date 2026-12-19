'use strict'
const page = document.documentElement
const modes = [...document.querySelectorAll('button[data-view]')]
const theme = document.querySelector('#theme')
const system = matchMedia('(prefers-color-scheme: dark)')
const projects = [...document.querySelectorAll('li a')]
let style = page.dataset.theme
const list = document.querySelector('main ul')
const store = (key,value) => {
  try { localStorage.setItem('iweb.'+key,value) } catch { /* temporary preferences */ }
}
function setTheme() {
  const dark = style ? style==='dark' : system.matches
  page.dataset.theme = dark ? 'dark' : 'light'
  theme.title = dark ? '切换到浅色' : '切换到深色'
  theme.setAttribute('aria-label',theme.title)
}
function setMode(view) {
  page.dataset.view = view
  for(const button of modes) button.setAttribute('aria-pressed',String(button.dataset.view === view))
}
modes.forEach(button => button.onclick=()=>{
  setMode(button.dataset.view)
  store('list',page.dataset.view === 'list' ? 'yes' : 'no')
})
theme.onclick=()=>{
  style = page.dataset.theme === 'dark' ? 'light' : 'dark'
  setTheme()
  store('theme',style)
}
system.addEventListener('change',setTheme)
setTheme()
setMode(page.dataset.view || 'shelf')
document.querySelector('.controls').hidden=false
document.querySelector('main').addEventListener('keydown',event=>{
  const index=projects.indexOf(event.target)
  if(index<0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
  const cols=page.dataset.view==='list' ? 1 : getComputedStyle(list).gridTemplateColumns.split(' ').length
  const moves={ArrowUp:-cols,ArrowDown:cols,ArrowRight:1,ArrowLeft:-1,Home:-index,End:projects.length-1-index}
  if (!Object.hasOwn(moves,event.key)) return
  const next=projects[index+moves[event.key]]
  if(next) { event.preventDefault(); next.focus() }
})
