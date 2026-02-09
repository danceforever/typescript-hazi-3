
export function isStringTask(task: any): task is string {
  return typeof task === "string";
}


export function isObjectTask(task: any): task is { message: string; dueDate: Date } {
  return typeof task === "object" && "message" in task && "dueDate" in task;
}
