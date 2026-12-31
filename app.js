const get = selector => document.querySelector(selector)
const search = get('input')
const md = window.markdownit().use(texmath, {engine: katex, delimiters: 'dollars'})
let category = '全部'
let favorites = new Set()
try { favorites = new Set(JSON.parse(localStorage.getItem('study-stars') || '[]')) } catch {}

function toggle(id) {
  if (favorites.has(id)) favorites.delete(id)
  else favorites.add(id)
  try { localStorage.setItem('study-stars', JSON.stringify([...favorites])) }
  catch { alert('当前浏览器只支持本次阅读期间收藏。') }
  render()
}

function element(tag, text, cls) {
  const node = document.createElement(tag)
  node.textContent = text
  if (cls) node.className = cls
  return node
}

function render() {
  const route = decodeURIComponent(location.hash.slice(2))
  const note = notes.find(item => item.id === route)
  const saved = route === 'saved'
  const practice = route === 'practice'
  get('#practice').classList.toggle('active', practice)
  get('#home').classList.toggle('active', !saved && !practice)
  get('#saved').classList.toggle('active', saved)
  get('#reader').hidden = !note
  get('#library').hidden = !!note || practice
  get('#bank').hidden = !practice
  search.placeholder = practice ? '搜索题型、解法或题目' : '搜索笔记或公式'
  search.setAttribute('aria-label', search.placeholder)
  if (practice) {
    document.title = '习题库 · 拾页'
    renderBank()
    return
  }
  document.title = (note ? note.title : saved ? '我的收藏' : '学习笔记') + ' · 拾页'
  if (note) {
    const button = get('#save')
    button.textContent = favorites.has(note.id) ? '★ 已收藏' : '☆ 收藏'
    button.onclick = () => toggle(note.id)
    const article = get('article')
    if (article.dataset.note === note.id) return
    article.dataset.note = note.id
    const [quick, full] = note.body.split('<!-- full -->')
    article.innerHTML = md.render(quick)
    if (full) {
      article.prepend(element('div', '考前速记', 'label'))
      const details = document.createElement('details')
      const summary = element('summary', '展开详细笔记')
      const content = element('div', '')
      content.innerHTML = md.render(full)
      details.append(summary, content)
      details.ontoggle = () => {
        summary.textContent = details.open ? '收起详细笔记' : '展开详细笔记'
      }
      article.append(details)
    }
    return
  }
  delete get('article').dataset.note
  const source = saved ? notes.filter(item => favorites.has(item.id)) : notes
  get('.cover h1').textContent = saved ? '我的收藏' : '学习笔记'
  const categories = [...new Set(source.map(item => item.category))]
  get('#count').textContent = source.length + ' 篇笔记  ·  ' + categories.length + ' 个分类'
  if (!categories.includes(category)) category = '全部'
  get('#filters').replaceChildren()
  for (const name of ['全部', ...categories]) {
    const button = element('button', name, name === category ? 'chosen' : '')
    button.onclick = () => { category = name; render() }
    get('#filters').append(button)
  }
  const list = get('#list')
  list.replaceChildren()
  const q = search.value.trim().toLowerCase()
  for (const item of source) {
    if (category !== '全部' && category !== item.category) continue
    if (![item.title, item.category, item.desc, item.body].join(' ').toLowerCase().includes(q)) continue
    const row = element('div', '', 'entry')
    const link = element('a', '')
    link.href = '#/' + item.id
    link.onclick = () => {
      get('#back').href = saved ? '#/saved' : '#/'
      get('#back').textContent = saved ? '← 我的收藏' : '← 全部笔记'
    }
    link.append(element('span',item.category,'category'),element('span',item.title,'name'),element('span',item.desc,'desc'))
    const active = favorites.has(item.id)
    const button = element('button', active ? '★' : '☆', 'star')
    button.setAttribute('aria-label', (active ? '取消收藏' : '收藏') + item.title)
    button.setAttribute('aria-pressed', active)
    button.onclick = () => toggle(item.id)
    row.append(link, button)
    list.append(row)
  }
  if (!list.children.length) list.append(element('p', q ? '没有匹配的笔记，试试其他关键词。' : saved ? '点击笔记旁的星星即可收藏。' : '还没有笔记。'))
}

function draw() {
  const canvas = get('canvas')
  const w = canvas.clientWidth, h = canvas.clientHeight
  if (!w) return
  canvas.width = 2*w
  canvas.height = 2*h
  const ctx = canvas.getContext('2d')
  ctx.scale(2,2)
  ctx.strokeStyle = '#21569819'
  for (let x=0; x<w; x+=24) ctx.strokeRect(x,0,24,h)
  for (let y=0; y<h; y+=24) ctx.strokeRect(0,y,w,24)
  for (let i=0;i<11;i++) {
    ctx.beginPath()
    for (let x=0;x<=w;x++) {
      const t=x/w
      ctx.lineTo(x,h*(0.52+0.37*Math.sin(8*t+i*0.13)*Math.sin(2.6*t)))
    }
    ctx.strokeStyle = i===0 ? '#20559d' : '#467db679'
    ctx.lineWidth = i===0 ? 2.3 : 1
    ctx.stroke()
  }
  const fade=ctx.createLinearGradient(0,0,w*.4,0)
  fade.addColorStop(0,'#e9f1fa')
  fade.addColorStop(1,'#e9f1fa00')
  ctx.fillStyle=fade
  ctx.fillRect(0,0,w,h)
}
new ResizeObserver(draw).observe(get('canvas'))
window.onhashchange = () => {render(); window.scrollTo(0,0)}
search.oninput = () => {
  category = '全部'
  if (!get('#reader').hidden) location.hash = '#/'
  else render()
}
get('#home').onclick = () => {search.value='';category='全部';render()}
get('#saved').onclick = get('#home').onclick
get('#practice').onclick = get('#home').onclick
document.onkeydown = event => {
  if (event.key === '/' && document.activeElement !== search) {
    event.preventDefault()
    search.focus()
  }
}
setupBank()
render()
