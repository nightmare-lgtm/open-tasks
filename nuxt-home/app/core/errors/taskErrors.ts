export class TaskPermissionError extends Error {
    constructor(message='No permission to delete task'){
        super(message)
        this.name = 'TaskPermissionError'
    }
}