module.exports = (req, res) => {
    const url = new URL(req.url, 'http://localhost')

    const xParam = url.searchParams.get('x')
    const yParam = url.searchParams.get('y')

    const x = Number(xParam)
    const y = Number(yParam)
    
    function gcd(a, b){
        while(b !== 0){
            const rem = a % b
            a = b
            b = rem
        }
        return a
    }

    function lcm(a, b){
        return (a / gcd(a, b)) * b
    }

    res.setHeader('Content-Type', 'text/plain; charset=utf-8')

    if(
        req.method === 'GET' &&
        xParam !== null &&
        yParam !== null &&
        Number.isSafeInteger(x) && x>0 &&
        Number.isSafeInteger(y) && y>0) {
        res.end(String(lcm(x, y)))
    }
    else {
        res.end('NaN')
    }
}