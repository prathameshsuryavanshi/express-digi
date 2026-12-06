import express from 'express'

const app = express()
const port=3000
app.use(express.json());

let teaData=[]
let nextId=1

app.post('/teas',(req,res) => {
    const {name, price} = req.body
    const newTea = {id: nextId++, name, price}
    teaData.push(newTea)
    res.status(201).send(newTea)
})
app.get('/teas',(req,res) => {
    res.status(200).send(teaData)
})

app.get('/teas/:id', (req,res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send({message: 'Tea not found'})
    }
    res.status(200).send(tea)
})

app.put('/teas/:id', (req,res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send({message: 'Tea not found'})
    }
    const {name, price} = req.body
    tea.name = name
    tea.price = price
    res.status(200).send(tea)
})

app.delete('/teas/:id', (req,res) => {
    const Index= teaData.findIndex(t => t.id === parseInt(req.params.id))
    if(Index === -1) {
        return res.status(404).send('tea not found')
    }
    teaData.splice(index, 1)
    return res.status(204).send('deleted')
});
 /* app.get('/', (req,res) => {
    res.send('hello from my side');
});

app.get('/hi', (req,res) => {
    res.send('hello, this is testing the API')
})
app.get('/twitter', (req,res) => {
    res.send('i am testing the reqquest');
})
app.get('/hii', (req,res) => {
    res.json({ message: 'hello' });
});
app.get('/testing', (req,res) => {
    res.json({ message: "tesing successfully" });
});*/


app.listen(port,()=>{
    console.log(`server is running on port ${port}...`);
}) 

