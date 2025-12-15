const fs = require('fs')
const path = require('path')
const glob = require('glob')

const replacements = [
    { from: /#673ab7/gi, to: '#FFC107' }, // primary purple -> yellow
    { from: /#7c4dff/gi, to: '#F9A825' }, // purple accent -> darker yellow
    { from: /#4527a0/gi, to: '#FF6F00' }, // deep purple -> orange-ish
    { from: /#6200ea/gi, to: '#FFA000' } // purple -> amber dark
]

const targetGlob = path.join(__dirname, '..', 'src', 'assets', 'images', '**', '*.svg')

console.log('Searching for SVGs in:', targetGlob)
const files = glob.sync(targetGlob, { nodir: true })
console.log('Found', files.length, 'SVG files.')

files.forEach((file) => {
    let content = fs.readFileSync(file, 'utf8')
    let original = content
    replacements.forEach((r) => {
        content = content.replace(r.from, r.to)
    })
    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8')
        console.log('Updated:', path.relative(process.cwd(), file))
    }
})

console.log('Done. Please rebuild the UI package to regenerate build assets (e.g., npm run build in packages/ui).')
