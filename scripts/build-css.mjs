import { transform } from 'lightningcss'
import fs from 'node:fs'
import path from 'node:path'

const [, , inFile, outFile] = process.argv

if (!inFile || !outFile) {
  console.error('Usage: node build-css.mjs <input.css> <output.css>')
  process.exit(1)
}

const inputPath = path.resolve(process.cwd(), inFile)
const outputPath = path.resolve(process.cwd(), outFile)

const code = fs.readFileSync(inputPath)

const result = transform({
  filename: path.basename(inputPath),
  code,
  minify: true,
  // とりあえずターゲット無しでOK（必要になったら追加）
  // targets: { safari: (16 << 16) | 4 }, // 例: Safari 16.4
})

fs.mkdirSync(path.dirname(outputPath), { recursive: true })
fs.writeFileSync(outputPath, result.code)

console.log(`Built: ${inFile} -> ${outFile}`)
