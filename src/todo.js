class Todo{
    constructor(title,description,dueDate,priority,notes,checklist){
        this.title = title
        this.description = description
        this.dueDate = dueDate
        this.priority = priority
        this.notes = notes
        this.checklist = checklist
        this.status = 'not done'
        this.id = crypto.randomUUID()

    }
    
    toggleStatus(){
        this.status = this.status === 'not done' ? 'done' : 'not done'
    }
}

export default Todo