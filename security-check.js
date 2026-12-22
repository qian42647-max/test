#!/usr/bin/env node
'use strict'

// 简易静态检查脚本：扫描源码中「未转义内容直接写入 innerHTML」的 DOM XSS 风险。
// 用法: node security-check.js [文件路径，默认 tools.js]

const fs = require('fs')
const path = require('path')

const target = process.argv[2] || path.join(__dirname, 'tools.js')
const source = fs.readFileSync(target, 'utf8')
const lines = source.split(/\r?\n/)

const findings = []

lines.forEach((line, index) => {
  // 命中 innerHTML 赋值
  if (!/\.innerHTML\s*=/.test(line)) return
  // 排除明显安全的写法：textContent、转义函数、纯静态字符串
  const hasDynamicConcat = /\+/.test(line) || /\$\{/.test(line)
  const hasSanitize = /escape|sanitize|encode|DOMPurify|textContent/i.test(line)
  if (hasDynamicConcat && !hasSanitize) {
    findings.push({
      line: index + 1,
      code: line.trim(),
    })
  }
})

if (findings.length === 0) {
  console.log(`[PASS] 未在 ${path.basename(target)} 中检出 DOM XSS 风险。`)
  process.exit(0)
}

console.log(`[FOUND] 在 ${path.basename(target)} 中检出 ${findings.length} 处 DOM XSS 风险：`)
findings.forEach(f => {
  console.log(`  - 第 ${f.line} 行: ${f.code}`)
})
console.log('\n建议：改用 textContent，或对动态内容做 HTML 转义后再写入 innerHTML。')
process.exit(1)
