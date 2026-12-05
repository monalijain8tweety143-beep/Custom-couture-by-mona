import fs from 'fs'
const lines = fs.readFileSync('public/images/IMAGE_MANIFEST.txt', 'utf8').split('\n').filter(l => l && !l.startsWith('#'))
const miss = (opt) => lines.filter(l => l.startsWith('?') === opt).map(l => l.replace('?', '')).filter(f => !fs.existsSync('public/images/' + f))
const total = lines.filter(l => !l.startsWith('?')).length, req = miss(false), opt = miss(true)
console.log(`Required: ${total - req.length}/${total} present`)
if (req.length) console.log('Missing required:\n' + req.join('\n'))
console.log(`Optional extra product views missing: ${opt.length}`)
