const math = String.raw
const exercises = [
  {
    set: '01', type: '指数型极限', methods: ['底数减一', '泰勒展开'],
    task: math`求 $\displaystyle\lim_{x\to0}\left(\frac{\tan x}{x}\right)^{1/x^2}$。`,
    hint: '先从整个底数减去 1，再通分。',
    solution: math`取对数，因 $\ln(1+u)\sim u$，指数极限为 $\displaystyle\lim_{x\to0}\frac{\tan x-x}{x^3}=\frac13$。原极限为 $e^{1/3}$。`
  },
  {
    set: '01', type: '指数型极限', methods: ['三角化简', '洛必达法则'],
    task: math`求 $\displaystyle\lim_{x\to0}\left(\frac{\sin x}{\tan x}\right)^{1/x^2}$。`,
    hint: '先把正切写成正弦与余弦的商。',
    solution: math`底数为 $\cos x$。对 $\frac{\ln\cos x}{x^2}$ 用洛必达法则，得 $\lim_{x\to0}\frac{-\tan x}{2x}=-\frac12$。原极限为 $e^{-1/2}$。`
  },
  {
    set: '01', type: '指数型极限', methods: ['底数减一', '泰勒展开'],
    task: math`求 $\displaystyle\lim_{x\to0}\left(\frac{e^x-1}{x}\right)^{1/x}$。`,
    hint: '先展开到二次项，再除以 x。',
    solution: math`底数减一再乘指数，得 $\frac{e^x-1-x}{x^2}\to\frac12$。原极限为 $\sqrt e$。`
  },
  {
    set: '02', type: '含参数极限', methods: ['泰勒展开', '比较系数'],
    task: math`求使 $\displaystyle\lim_{x\to0}\frac{\ln(1+2x)-ax}{x^2}$ 存在且有限的 $a$，并求极限。`,
    hint: '一次项必须抵消。',
    solution: math`分子为 $(2-a)x-2x^2+o(x^2)$。故 $a=2$，极限为 $-2$。`
  },
  {
    set: '02', type: '含参数极限', methods: ['泰勒展开', '比较系数'],
    task: math`若 $\displaystyle\lim_{x\to0}\frac{\sin(ax)-bx}{x^3}=-\frac43$，求 $a,b$。`,
    hint: '一次项决定两个参数的关系，三次项决定具体值。',
    solution: math`分子为 $(a-b)x-\frac{a^3}{6}x^3+o(x^3)$。由 $a=b$ 和 $-a^3/6=-4/3$ 得 $a=b=2$。`
  },
  {
    set: '02', type: '含参数极限', methods: ['泰勒展开', '比较系数'],
    task: math`求使 $\displaystyle\lim_{x\to0}\frac{\tan x-ax-bx^2}{x^3}$ 存在且有限的 $a,b$，并求极限。`,
    hint: '正切的展开式只有奇次项。',
    solution: math`分子为 $(1-a)x-bx^2+x^3/3+o(x^3)$。令低阶项系数为零得 $a=1,b=0$，极限为 $1/3$。`
  },
  {
    set: '02', type: '含参数极限', methods: ['底数减一', '泰勒展开'],
    task: math`已知 $a>0$，若 $\displaystyle\lim_{x\to0}\left(\frac{\tan(ax)}{ax}\right)^{1/x^2}=e^3$，求 $a$。`,
    hint: '通分后注意分母中也有 a。',
    solution: math`底数减一再乘指数，得 $\frac{\tan(ax)-ax}{ax^3}\to\frac{a^2}{3}$。故 $a^2/3=3$，取正根 $a=3$。`
  },
  {
    set: '03', type: '求和型数列极限', methods: ['定积分定义'],
    task: math`化为定积分并求 $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{n}\frac1{2n+k}$。`,
    hint: '每一项提取 1/n，观察 k/n 的取值范围。',
    solution: math`每项为 $\frac1n\frac1{2+k/n}$，故极限为 $\int_0^1\frac{dx}{2+x}=\ln\frac32$。`
  },
  {
    set: '03', type: '求和型数列极限', methods: ['定积分定义'],
    task: math`化为定积分并求 $\displaystyle\lim_{n\to\infty}\sum_{k=1}^{2n}\frac1{n+k}$。`,
    hint: '每个矩形宽 1/n，一共有 2n 个。',
    solution: math`每项为 $\frac1n\frac1{1+k/n}$，右端点最大为 $2$，故极限为 $\int_0^2\frac{dx}{1+x}=\ln3$。`
  },
  {
    set: '04', type: '递推数列', methods: ['递推作差', '单调有界定理', '压缩法'],
    task: math`已知 $x_1=1$，$x_{n+1}=\sqrt{6+x_n}$。证明数列单调递增且有上界，再说明极限存在并求极限。`,
    hint: '先比较相邻差的符号。证明递增后，把递增不等式两边平方。',
    solution: math`**递推作差**　$x_2>x_1$，且 $x_{n+1}-x_n=\frac{x_n-x_{n-1}}{x_{n+1}+x_n}$，故递增。

**找上界**　由 $0<x_n<\sqrt{6+x_n}$ 得 $(x_n-3)(x_n+2)<0$，所以 $x_n<3$。

**单调有界**　极限存在。解 $L=\sqrt{6+L}$ 得 $L=3$。

**压缩法验算**　$|x_{n+1}-3|=\frac{|x_n-3|}{x_{n+1}+3}\le\frac13|x_n-3|$，误差趋零。第一问仍需证明单调性。`
  }
]

function setupBank() {
  for (const [id, values] of [['#type', exercises.map(q => q.type)], ['#method', exercises.flatMap(q => q.methods)]]) {
    const select = get(id)
    select.add(new Option('全部', ''))
    for (const name of new Set(values)) select.add(new Option(name, name))
    select.onchange = renderBank
  }
  get('#reset').onclick = () => {
    get('#type').value = get('#method').value = search.value = ''
    renderBank()
  }
}

function reveal(label, text) {
  const details = document.createElement('details')
  const content = element('div', '')
  content.innerHTML = md.render(text)
  details.append(element('summary', label), content)
  return details
}

function renderBank() {
  const type = get('#type').value
  const method = get('#method').value
  const query = search.value.trim().toLowerCase()
  const list = get('#questions')
  list.replaceChildren()
  const numbers = {}
  exercises.forEach(q => {
    numbers[q.set] = (numbers[q.set] || 0) + 1
    if (type && type !== q.type) return
    if (method && !q.methods.includes(method)) return
    if (![q.type, ...q.methods, q.task, q.set].join(' ').toLowerCase().includes(query)) return
    const card = element('section', '', 'problem')
    const head = element('div', '', 'tools')
    const pdf = element('a', '整组手写版 ↗')
    pdf.href = 'sheets/' + q.set + '.pdf'
    pdf.target = '_blank'
    head.append(element('span', q.type + ' · 专项 ' + q.set + ' 第' + numbers[q.set] + '题'), pdf)
    const task = element('div', '', 'task')
    task.innerHTML = md.render(q.task)
    card.append(head, task, reveal('提示',q.hint), reveal('解答', '**' + q.methods.join(' · ') + '**\n\n' + q.solution))
    list.append(card)
  })
  get('#total').textContent = list.children.length ? '原创练习 · ' + list.children.length + ' 题' : '当前组合没有题目，试试重置筛选。'
}
