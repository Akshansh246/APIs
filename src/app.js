const express = require('express');

const app = express()
app.use(express.json())

const notes = []

app.get('/',(req, res)=>{
    res.send('Helloo')
})

app.post('/notes', (req, res) => {
    console.log(req.body)
    notes.push(req.body)
    res.send('note added')
});

app.get('/notes', (req, res) => {
    res.send(notes)
});

app.delete('/notes/:index', (req, res) => {
    console.log(req.params.index)
    delete notes[req.params.index]
    res.send(`${req.params.index} note deleted successfullyy..`) 
});

app.patch('/notes/:index', (req, res) => {
    notes[req.params.index].description = req.body.description
    res.send('Note updated successfullyy....')
});

module.exports = app