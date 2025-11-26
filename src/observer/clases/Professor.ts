import { IPublisher } from "../interfaces/IPublisher";
import { ISubscriber } from "../interfaces/ISubscriber";

export class Professor implements IPublisher {
  private students: ISubscriber[] = [];

  subscribe(subscriber: ISubscriber): void {
    this.students.push(subscriber);
  }

  unsubscribe(subscriber: ISubscriber): void {
    this.students = this.students.filter(s => s !== subscriber);
  }

  publish(task: string): void {
    console.log(`[Profesor] Publicó: ${task}`);
    this.students.forEach(s => s.update(task));
  }
}
