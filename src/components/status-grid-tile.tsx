import { Cell, Row } from "react-aria-components";
import type { serviceInfo } from "@/project-types/service-info";

const statusIndicator = new Map([
  ["Operational", "#228B22"],
  ["Partial System Outage", "#E30E0E"],
  ["Critical System Outage", "#ffffff"],
]);

export function StatusGridTile({ data }: { data: serviceInfo }) {
  const { id, name, status, updated_at } = data;

  const statusColor = statusIndicator.get(status);

  return (
    <Row className="table-row">
      <Cell>{id}</Cell>
      <Cell>{name}</Cell>
      <Cell>{status}</Cell>
      <Cell style={{ backgroundColor: statusColor }} />
      <Cell>{updated_at.toString()}</Cell>
    </Row>
  );
}

/*
<Column>Id</Column>
        <Column>Name</Column>
        <Column>Status</Column>
        <Column />
        <Column>Date updated</Column>
*/
