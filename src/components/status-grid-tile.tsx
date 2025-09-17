import { Cell, Row } from "react-aria-components";
import type { serviceInfo } from "@/project-types/service-info";

export function StatusGridTile({ data }: { data: serviceInfo }) {
  const statusIndicator: Record<string, string> = {
    Operational: "#228B22",
    "Partial System Outage": "#E30E0E",
  };

  return (
    <Row className="table-row">
      <Cell>{data.id}</Cell>
      <Cell>{data.name}</Cell>
      <Cell>{data.status}</Cell>
      <Cell style={{ backgroundColor: statusIndicator.Operational }} />
      <Cell>{data.updated_at.toString()}</Cell>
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
