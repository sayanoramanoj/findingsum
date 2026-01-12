const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/findSum', (req, res) => {
  const a = Number(req.query.a);
  const b = Number(req.query.b);

  if (isNaN(a) || isNaN(b)) {
    return res.status(400).send('Please provide valid numbers');
  }

  const sum = a + b;
  res.send(`Sum is ${sum}`);
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
