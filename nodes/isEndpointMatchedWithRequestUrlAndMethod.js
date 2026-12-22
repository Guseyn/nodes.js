/**
 * @param {import('./types.js').NodesRoutable} endpoint
 * @param {string} requestUrl
 * @param {string} requestMethod
 * @returns {boolean}
 */
export default function isEndpointMatchedWithRequestUrlAndMethod(endpoint, requestUrl, requestMethod) {
  let match = false
  if (endpoint.method && requestMethod) {
    endpoint.method = endpoint.method.trim()
    const isEndpointCors = endpoint.useCors || endpoint.allowedOrigins !== undefined
    if (isEndpointCors) {
      endpoint.method += ',OPTIONS'
    }
    const methods = endpoint.method.split(',').map(t => t.trim())
    // HEAD is GET without the body (RFC 9110), so whatever answers GET answers HEAD;
    // the stream drops the body (see handleRequests and streamFile)
    const methodIsIncluded = methods.includes(requestMethod) || (requestMethod === 'HEAD' && methods.includes('GET'))
    match = methodIsIncluded && matchUrlPattern(endpoint.urlPattern, requestUrl)
  } else {
    match = matchUrlPattern(endpoint.urlPattern, requestUrl)
  }
  return match
}

/**
 * @param {string | RegExp} pattern
 * @param {string} url
 */
function matchUrlPattern(pattern, url) {
  if (pattern instanceof RegExp) {
    return pattern.test(url)
  }
  const patternParts = pattern.split('?')
  const patternPathParts = patternParts[0].split('/').filter(p => p !== '')

  const urlParts = url.split('?')
  const urlPathParts = urlParts[0].split('/').filter(p => p !== '')

  if (patternPathParts.length !== urlPathParts.length) {
    return false
  }

  for (let i = 0; i < patternPathParts.length; i++) {
    const patternPathPart = patternPathParts[i]
    const urlPathPart = urlPathParts[i]
    
    if (patternPathPart.startsWith(':')) {
      continue
    }
    
    if (patternPathPart === '*') {
      continue
    }
    
    if (patternPathPart !== urlPathPart) {
      return false
    }
  }
  return true
}
