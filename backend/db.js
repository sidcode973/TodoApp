/*
*Todo {
  title: string;
  description?: string;
  completed: boolean;}
*/

const mongooge = require('mongoose') ; 

mongooge.connect("mongodb+srv://sidcode973:siddharth@cluster0.x0tllv2.mongodb.net/todoApp?appName=Cluster0");

const todoSchema = new mongooge.Schema({
     title : String  , 
     description: String ,
     completed: Boolean,
})

const todo  = mongooge.model("todos" , todoSchema) ; 

module.exports ={
    todo,
}
