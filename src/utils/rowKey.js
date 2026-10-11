let nextId = 0

// 表单行的 key 只需在当前页面会话中唯一，无需依赖安全上下文中的 Web Crypto。
export function nextRowKey() {
  nextId += 1
  return nextId
}
