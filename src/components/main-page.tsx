import { Heading } from "react-aria-components";
import { StatusGrid } from "@components/status-grid";

export function MainPage() {
  return (
    <div>
      <Heading className="App-header font-bold">GitHub Status</Heading>
      <StatusGrid />
    </div>
  );
}
