import { AmbilDataUsers } from "../lib/actions";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import Link from "next/link";

export default async function Home() {
  const users = await AmbilDataUsers();

  return (
    <>
      <Table>
        <TableCaption>ID, Nama dan Barang</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">ID</TableHead>
            <TableHead>NAMA</TableHead>
            <TableHead>BARANG</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((users) => (
            <TableRow key={users.id}>
              <TableCell className="font-medium">{users.id}</TableCell>
              <TableCell>{users.nama}</TableCell>
              <TableCell>{users.barang}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-center mt-6">
        <Link href="/nama">
          <Button variant="primary" className="flex items-center bg-gray-500">
            Move To Users
          </Button>
        </Link>
      </div>

    </>
  );
}