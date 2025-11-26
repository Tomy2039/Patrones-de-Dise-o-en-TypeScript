import { Professor } from "./clases/Professor";
import { Student } from "./clases/Student";

export function runObserver() {
  console.log("\n=== OBSERVER: Profesor → Alumnos ===");

  const prof = new Professor();
  const s1 = new Student("Ana");
  const s2 = new Student("Luis");

  prof.subscribe(s1);
  prof.subscribe(s2);

  prof.publish("TP1: Naturales — entrega jueves 11:00.");
  prof.unsubscribe(s2);
  prof.publish("TP2: Sociales — entrega martes 10:00.");
}
