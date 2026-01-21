import Project from "./project"
import Todo from "./todo"

class Storage{
    static retrieveProjects(){
        const projectsString = localStorage.getItem('projectsKey')

        const projectsData = JSON.parse(projectsString) || []

        return projectsData.map(data=>{

            const todos = data.todos.map(todoData=>{
                const todo = new Todo(
                    todoData.title,
                    todoData.description,
                    todoData.dueDate,
                    todoData.priority,
                    todoData.notes,
                    todoData.checklist
                )
                todo.id = todoData.id
                todo.status = todoData.status
                return todo
            })

            const project = new Project(data.name, todos)
            project.id = data.id  
            return project
        })

    }

    static storeProjects(projects){
        localStorage.setItem('projectsKey', JSON.stringify(projects))
    }
}

export default Storage