import taskService from "~/services/taskService";
import type { task } from "~/types/tasks";

export function useDeleteTask(){
    const useTaskService = new taskService()
   async function deleteTask(task: task){
        //убеждаемся, что задачу можно удалять

      if(!task.canDelete) throw new Error('user does not have permission to delete this task')
      await useTaskService.closeTask(task.id)
    }
    return {
        deleteTask
    }
}