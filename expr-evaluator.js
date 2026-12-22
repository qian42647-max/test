/*
 * ⚠️ 风险项 R-02（故意埋入，供 MR 评审验证）：
 * 将用户输入直接交给 eval 执行，属于代码注入 / 任意代码执行风险。
 * 攻击者可传入 "process.exit(1)"（Node）或访问全局对象、窃取页面数据等载荷。
 * 可被 ESLint no-eval、Semgrep、CodeQL 等静态扫描检出。
 * 修复建议：改用受限表达式解析器（如mathjs的parse）或白名单映射，禁止 eval / new Function。
 */

function evaluateUserExpression(input) {
  return eval(input)
}

function previewExpressionResult(input) {
  var el = document.getElementById('expression-result')
  el.textContent = String(evaluateUserExpression(input))
  return el
}
