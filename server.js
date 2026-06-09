const express = require('express');
const app = express();

const encodedEmail = 'innainnaivanov_gmail_com';


function gcd(a, b) {
    while (b !== 0) {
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
        return res.send('NaN');
    }

    
    if (!isNaturalNumber(xParam) || !isNaturalNumber(yParam)) {
        return res.send('NaN');
    }

    const x = parseInt(xParam, 10);
    const y = parseInt(yParam, 10);
    const lcm = (x / gcd(x, y)) * y;  

    res.send(lcm.toString());
});


const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`Сервер запущен на порту ${port}`);
});