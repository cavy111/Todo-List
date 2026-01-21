import { createProject, createTodo, getProjects, deleteProject } from "./index"
import Storage from "./storage"

class Display{
    static renderAddingDialog(){
        const dialog = document.querySelector('dialog')
        
        dialog.textContent = ''

        const projects = getProjects()

        const closeBtn = document.createElement('button')
        closeBtn.classList.add('close-modal')
        closeBtn.autofocus = true
        closeBtn.textContent = 'close'
        closeBtn.addEventListener('click',()=>dialog.close())
        dialog.append(closeBtn)

        const heading = document.createElement('h2')
        heading.textContent = 'Enter Todo Details'
        dialog.append(heading)

        const form = document.createElement('form')
        for (let formDetail of formDetails){
            const div = document.createElement('div')
            div.classList.add('input-item')
            const label = document.createElement('label')
            label.setAttribute('for',formDetail.label) 
            label.textContent = formDetail.label
            const input = document.createElement(formDetail.tag)
            if (formDetail.type !== ''){
                input.type=formDetail.type
            }
            input.id=formDetail.label
            input.name=formDetail.label
            input.required=true
            if (formDetail.children){
                for (let child of formDetail.children){
                    const tag = document.createElement(child.tag)
                    tag.value=child.value
                    tag.textContent=child.value
                    input.append(tag)
                }
            }
            div.append(label)
            div.append(input)
            form.append(div)

        }

        const div = document.createElement('div')
        div.classList.add('input-item')
        const label = document.createElement('label')
        label.setAttribute('for','project') 
        label.textContent = 'Project'
        const input = document.createElement('select')
        input.id = 'project'
        input.name = 'project'
        
        for (let proj of projects){
            let option = document.createElement('option')
            option.value = proj.id
            option.textContent = proj.name
            input.append(option)
        }
        div.append(input)
        form.append(div)

        const formBtn = document.createElement('button')
        formBtn.type='submit'
        formBtn.textContent = 'add todo'
        form.append(formBtn)
        form.addEventListener('submit',(e)=>{
            e.preventDefault()
            const formData = new FormData(form)
            createTodo(formData)
            form.reset()
            dialog.close()
            Display.renderProjectList()
        })

        dialog.append(form)

        dialog.showModal()
    }

    static renderDetailsDialog(todo){
         const dialog = document.querySelector('dialog')
        
        dialog.textContent = ''

        const closeBtn = document.createElement('button')
        closeBtn.classList.add('close-modal')
        closeBtn.autofocus = true
        closeBtn.textContent = 'close'
        closeBtn.addEventListener('click',()=>dialog.close())
        dialog.append(closeBtn)

        const heading = document.createElement('h2')
        heading.textContent = 'Todo Details'
        dialog.append(heading)

        for (let [Key,value] of Object.entries(todo)){
            if (Key === 'id'){
                continue
            }
            const div = document.createElement('div')
            div.classList.add('details-item')

            const p1 = document.createElement('p')
            p1.classList.add('detail-heading')
            p1.textContent = `${Key}:`
            div.append(p1)

            const p2 = document.createElement('p')
            p2.textContent = value
            div.append(p2)

            dialog.append(div)
        }
        dialog.showModal()
    }

    static renderAddingProjectDialog(){
        const dialog = document.querySelector('dialog')
        
        dialog.textContent = ''

        const closeBtn = document.createElement('button')
        closeBtn.classList.add('close-modal')
        closeBtn.autofocus = true
        closeBtn.textContent = 'close'
        closeBtn.addEventListener('click',()=>dialog.close())
        dialog.append(closeBtn)

        const heading = document.createElement('h2')
        heading.textContent = 'Enter project details'
        dialog.append(heading)

        const form = document.createElement('form')
        const div = document.createElement('div')
        div.classList.add('input-item')
        const label = document.createElement('label')
        label.setAttribute('for','name') 
        label.textContent = 'Name'
        const input = document.createElement('input')
        input.id='name'
        input.name='name'
        input.required=true
        input.type='text'
        div.append(label)
        div.append(input)
        form.append(div)

        const formBtn = document.createElement('button')
        formBtn.type='submit'
        formBtn.textContent = 'add project'
        form.append(formBtn)
        form.addEventListener('submit',(e)=>{
            e.preventDefault()
            const formData = new FormData(form)
            createProject(formData.get('name'))
            form.reset()
            dialog.close()
            Display.renderProjectList()
        })

        dialog.append(form)

        dialog.showModal()
    }

    static renderProjectList(){
        const projects = getProjects()
        
        const containerDiv = document.querySelector('.cards-container')
        containerDiv.textContent = ''
        for (let project of projects){
            const cardDiv = document.createElement('div')
            cardDiv.classList.add('card')

            const titleH2 = document.createElement('h2')
            titleH2.textContent = project.name
            cardDiv.append(titleH2)

            for (let todo of project.todos){
                const cardItemDiv = document.createElement('div')
                cardItemDiv.classList.add('card-item')

                const todoItemSpan = document.createElement('span')
                todoItemSpan.innerHTML = `<b>${todo.title}</b> due <b>${todo.dueDate}</b> status <b>${todo.status}</b> priority <b>${todo.priority}</b>`
                cardItemDiv.append(todoItemSpan)

                const itemExpandButton = document.createElement('button')
                itemExpandButton.classList.add('expand')
                itemExpandButton.textContent = 'expand'
                itemExpandButton.addEventListener('click',()=>{
                    this.renderDetailsDialog(todo)
                })
                cardItemDiv.append(itemExpandButton)
                cardDiv.append(cardItemDiv)

                const itemRemoveButton = document.createElement('button')
                itemRemoveButton.classList.add('remove')
                itemRemoveButton.textContent = 'remove'
                itemRemoveButton.addEventListener('click',()=>{                    
                    project.removeTodo(todo.id)
                    this.renderProjectList()
                })
                cardItemDiv.append(itemRemoveButton)
                cardDiv.append(cardItemDiv)
                
                const itemToggleStatusButton = document.createElement('button')
                itemToggleStatusButton.classList.add('toggle-status')
                itemToggleStatusButton.textContent = 'toggle status'
                itemToggleStatusButton.addEventListener('click',()=>{                    
                    todo.toggleStatus()
                    projects.map((proj,index)=>{
                        if (proj.id === project.id){
                            projects[index] = project
                        }
                        Storage.storeProjects(projects)
                    })
                    this.renderProjectList()
                })
                cardItemDiv.append(itemToggleStatusButton)
                cardDiv.append(cardItemDiv)
            }

            const projectRemoveButton = document.createElement('button')
                projectRemoveButton.classList.add('removeProject')
                projectRemoveButton.textContent = 'delete'
                projectRemoveButton.addEventListener('click',()=>{
                    deleteProject(project.id)
                })
                cardDiv.append(projectRemoveButton)

            containerDiv.append(cardDiv)
        }
    }
}

const formDetails = [
    {
        tag:'input',
        label:'title',
        type: 'text',
    },
    {
        tag:'input',
        label:'description',
        type: 'text',
    },
    {
        tag:'input',
        label:'dueDate',
        type: 'date',
    },
    {
        tag: 'select',
        label:'priority',
        type: '',
        children:[
            {
            tag:'option',
            value:'high'
        },
        {
            tag:'option',
            value:'low'
        }
    ]
    },
    {
        tag:'textarea',
        label:'notes',
        type: ''
    },
    // {
    //     tag: 'select',
    //     label:'project',
    //     type: '',
    //     children:[
    //         {
    //         tag:'option',
    //         value:'high'
    //     },
    //     {
    //         tag:'option',
    //         value:'low'
    //     }
    // ]
    // },
]

export default Display