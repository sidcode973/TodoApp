const express = require('express') ; 
const { createTodo, updateTodo } = require('./types');
const { todo } = require('./db');
const app = express() ; 
const cors = require('cors') ;

app.use(cors()) ;

app.use(express.json()) ; 

app.post('/todo' , async (req ,res) => {
    const createPayload  = req.body ; 
    const parsedPayLoad = createTodo.safeParse(createPayload) ; 

    if(!parsedPayLoad.success){
        return res.status(411).json({
            msg:"you send wrong inputs",
        })
        return ; 
    }
    //put mangoose logic here
    await todo.create({
        title: parsedPayLoad.data.title,
        description: parsedPayLoad.data.description,
        completed: false,
    })

    res.json({
        msg:"todo created successfully",
    })
})

app.get('/todos' ,async (req , res) => {
    const todos = await todo.find({}) ; 

    res.json({
        todos
    })
})

app.put('/completed' , async (req , res) => {
    const updatePayload = req.body ;
    const parsedPayLoad = updateTodo.safeParse(updatePayload) ; 

    if(!parsedPayLoad.success){
        return res.status(411).json({
            msg:"you send wrong inputs",
        })
        return ; 
    }
    await todo.update ({
        _id: req.body.id,
    } ,  {
        completed: true 
    })
    res.json({
        msg:"todo marked as completed"
    })
})

app.listen(3000 , () => {
    console.log("server is running on port 3000") ;
}) ;