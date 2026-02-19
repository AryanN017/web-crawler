const{normalizeURL, getURLsFromHTML} = require('./crawl')
const{test, expect} = require('@jest/globals')

test('normlizeURL strip protocol', () => {
    const input='https://example.com/path/'
    const actual=normalizeURL(input) 
    const expected='example.com/path'
    expect(actual).toEqual(expected)
})

test('normlizeURL strip trailing slash', () => {
    const input='https://example.com/path/'
    const actual=normalizeURL(input) 
    const expected='example.com/path'
    expect(actual).toEqual(expected)
})

test('normlizeURL capitals', () => {
    const input='https://example.COM/path/'
    const actual=normalizeURL(input) 
    const expected='example.com/path'
    expect(actual).toEqual(expected)
})

test('normlizeURL strip http', () => {
    const input='http://example.COM/path/'
    const actual=normalizeURL(input) 
    const expected='example.com/path'
    expect(actual).toEqual(expected)
})

test('getURLsFromHTML absolute', () => {
    const inputHTMLBody=`
    <html>
        <body>
            <a href="https://example.com/path/">Example</a>
        </body> 
    </html>
  ` 
    const inputBaseURL="https://example.com/path/" 
    const actual=getURLsFromHTML(inputHTMLBody, inputBaseURL)
    const expected=["https://example.com/path/"]
    expect(actual).toEqual(expected) 
})

test('getURLsFromHTML relative', () => {
    const inputHTMLBody=`
    <html>
        <body>
            <a href="/path/">
                Example
            </a>
        </body> 
    </html>
  ` 
    const inputBaseURL="https://example.com" 
    const actual=getURLsFromHTML(inputHTMLBody, inputBaseURL)
    const expected=["https://example.com/path/"]
    expect(actual).toEqual(expected) 
})

test('getURLsFromHTML both', () => {
    const inputHTMLBody=`
    <html>
        <body>
            <a href="https://example.com/path1/">
                Example One
            </a>
            <a href="/path2/">
                Example Two
            </a>
        </body> 
    </html>
  ` 
    const inputBaseURL="https://example.com" 
    const actual=getURLsFromHTML(inputHTMLBody, inputBaseURL)
    const expected=["https://example.com/path1/", "https://example.com/path2/"]
    expect(actual).toEqual(expected) 
})

test('getURLsFromHTML invalid', () => {
    const inputHTMLBody=`
    <html>
        <body>
            <a href="invalid">
                Invalid URL
            </a>
        </body> 
    </html>
  ` 
    const inputBaseURL="https://example.com" 
    const actual=getURLsFromHTML(inputHTMLBody, inputBaseURL)
    const expected=[]
    expect(actual).toEqual(expected) 
})