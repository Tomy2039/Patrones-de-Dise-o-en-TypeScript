import { SimpleHttpClient } from "./clases/SimpleHttpClient";
import { FetchAdapter } from "./clases/FetchAdapter";
import { AxiosAdapter } from "./clases/AxiosAdapter";

export async function runAdapter() {
  console.log("\n=== ADAPTER: Fetch ↔ Axios ===");

  const client = new SimpleHttpClient(new FetchAdapter());
  const todo1 = await client.get<any>("https://jsonplaceholder.typicode.com/todos/1");
  console.log("Con fetch:", todo1);

  client.setAdapter(new AxiosAdapter());
  const todo2 = await client.get<any>("https://jsonplaceholder.typicode.com/todos/1");
  console.log("Con axios:", todo2);
}
