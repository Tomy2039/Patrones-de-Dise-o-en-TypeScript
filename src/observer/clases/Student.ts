import { ISubscriber } from "../interfaces/ISubscriber";

export class Student implements ISubscriber {
  constructor(private name: string) {}

  update(task: string): void {
    console.log(`[Alumno ${this.name}] Nueva notificación: ${task}`);
  }
}

//api con clases con patrones