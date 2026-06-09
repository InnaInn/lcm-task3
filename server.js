const express = require('express');
const app = express();

const encodedEmail = 'innainnaivanov_gmail_com';

function gcd(a, b) {
    while (b !== 0n) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function isNaturalNumber(str) {
    return /^[1-9][0-9]*$/.test(str);
}

app.get(`/${encodedEmail}`, (req, res) => {
    res.setHeader('Content-Type', 'text/plain');

    const xParam = req.query.x;
    const yParam = req.query.y;

    if (xParam === undefined || yParam === undefined) {
        return res.end('NaN');
    }

    if (!isNaturalNumber(xParam) || !isNaturalNumber(yParam)) {
        return res.end('NaN');
    }

    try {
        const x = BigInt(xParam);
        const y = BigInt(yParam);

        const lcm = (x / gcd(x, y)) * y;   
        res.end(lcm.toString());
    } catch (err) {
        res.end('NaN');
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Сервер запущен на порту ${port}`);
});
