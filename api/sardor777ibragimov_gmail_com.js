module.exports = (req, res) => {
    const url = new URL(req.url, 'http://localhost')

    const xParam = url.searchParams.get('x')
    const yParam = url.searchParams.get('y')

    res.setHeader('Content-Type', 'text/plain; charset=utf-8')

    if (
        req.method !== 'GET' ||
        xParam === null ||
        yParam === null ||
        !/^\d+$/.test(xParam) ||
        !/^\d+$/.test(yParam)
    ) {
        return res.end('NaN')
    }

    const x = BigInt(xParam)
    const y = BigInt(yParam)

    if (x <= 0n || y <= 0n) {
        return res.end('NaN')
    }

    function gcd(a, b) {
        while (b !== 0n) {
            const remainder = a % b
            a = b
            b = remainder
        }
        return a
    }

    function lcm(a, b) {
        return (a / gcd(a, b)) * b
    }

    res.end(lcm(x, y).toString())
}
