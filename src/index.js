import Project from "./project"
import Storage from "./storage"
import Todo from "./todo"
import './styles.css'
import Display from "./display"

export const getProjects = function(){
    let projects = Storage.retrieveProjects()
    if (projects.length === 0){        
        let defaultProject = new Project('default project')
        let projs = [defaultProject]
        Storage.storeProjects(projs)
        return Storage.retrieveProjects()
    }
    return projects 
}

export const createProject = function(name){
    const newProject = new Project(name)

    let projects = Storage.retrieveProjects()
    
    projects.push(newProject)
    Storage.storeProjects(projects)

    return newProject
}

const getProject =function(id){
    let projects = Storage.retrieveProjects()
    return projects.filter(proj=>proj.id === id)
}

export const deleteProject = function(id){
    let projects = getProjects().filter(proj=>proj.id !== id)
    
    Storage.storeProjects(projects)
    Display.renderProjectList()
}

export const createTodo = function(todoData){
    const title = todoData.get('title')
    const description = todoData.get('description')
    const dueDate = todoData.get('dueDate')
    const priority = todoData.get('priority')
    const notes = todoData.get('notes')
    const checklist = todoData.get('checklist')
    const projectId = todoData.get('project')

    const todo = new Todo(title,description,dueDate,priority,notes,checklist)
    
    const project = getProject(projectId)[0]
    project.addTodo(todo)
    let projects = Storage.retrieveProjects()
    projects.map((proj,i)=>{
        if(proj.id === projectId){
            projects[i] = project
        }
    })
    Storage.storeProjects(projects)

    return todo
}

let addBtn = document.querySelector('.addBtn')
let addProjBtn = document.querySelector('.addProjBtn')

addBtn.addEventListener('click',()=>{
    Display.renderAddingDialog()
})

addProjBtn.addEventListener('click',()=>{
    Display.renderAddingProjectDialog()
})

Display.renderProjectList()


