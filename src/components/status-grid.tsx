import type { serviceInfo } from "@project-types/service-info";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Column, Label, Table, TableBody, TableHeader } from "react-aria-components";
import { StatusGridTile } from "@components/status-grid-tile";

export function StatusGrid() {
  const getStatus = async () => {
    const response = await axios.get("https://www.githubstatus.com/api/v2/summary.json");
    return response;
  };

  const { isPending, isError, data, error } = useQuery({
    queryKey: ["get-status"],
    queryFn: getStatus,
  });

  if (isPending) {
    return <Label>Fetching data from GitHub servers...</Label>;
  }

  if (isError) {
    return <Label>There was an error: {error.message}</Label>;
  }

  return (
    <Table>
      <TableHeader>
        <Column isRowHeader>Id</Column>
        <Column>Name</Column>
        <Column>Status</Column>
        <Column />
        <Column>Date updated</Column>
      </TableHeader>
      <TableBody>
        {data.data.components.map((obj: serviceInfo) => (
          <StatusGridTile data={obj} key={obj.id} />
        ))}
      </TableBody>
    </Table>
  );
}
