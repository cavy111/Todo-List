import Storage from "./storage"

class Project {
    constructor(name,todos =[]){
        this.todos = todos
        this.name = name
        this.id = crypto.randomUUID()
    }

    addTodo(todo){
        this.todos.push(todo)
    }

    getTodo(id){
        return this.todos.filter(todo=>{
            todo.id === id
        })
    }

    getAllTodos(){
        return this.todos
    }
    
    updateTodo(id,data){
        this.todos.map((todo,index)=>{
            if (todo.id === id){
                this.todos[i] = data
            }
        })
    }

    removeTodo(id){
        this.todos = this.todos.filter(todo=>todo.id !== id)
        let projects = Storage.retrieveProjects()

        projects.map((proj,index)=>{
            if (proj.id === this.id){
                projects[index] = this
            }
        })

        Storage.storeProjects(projects)        
    }

    // toggleTodoStatus(todo){

    // }
}

export default Project