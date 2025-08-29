import { ngambilDataUsers } from "./lib/action";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default async function Home() {
  const users = await ngambilDataUsers();

  return (
    <div className="flex flex-col justify-center items-center gap-6 p-8 w-full">
      <h1 className="text-2xl font-bold">Daftar Users</h1>

      <div className="w-full max-w-md shadow rounded-2xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]">Id</TableHead>
              <TableHead>Nama</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user, index) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                <TableCell>{user.nama}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}