const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;
// Temporary storage (array)
let students = [];
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
// Handle form submission
app.post('/submit', (req, res) => {
const student = req.body;
// Store data
students.push(student);
res.send(`
<h3>Form Submitted Successfully</h3>
<p>Stored Data:</p>
<pre>${JSON.stringify(students, null, 2)}</pre>
<a href="/">Back</a>
`);
});

app.listen(PORT, () => {
console.log(`Server running at http://localhost:${PORT}`);
});