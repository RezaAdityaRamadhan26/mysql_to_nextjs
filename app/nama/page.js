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
import { AmbilDataUsers } from "../lib/actions";

export default async function Home() {
  const users = await AmbilDataUsers();

  return (
    <>
      <Table>
        <TableCaption>Daftar Nama</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Nama</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((username) => (
            <TableRow key={username.id}>
              <TableCell>{username.nama}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-center mt-6">
        <Link href="/barang">
          <Button variant="primary" className="flex items-center bg-gray-500">
            Move To Items
          </Button>
        </Link>
      </div>
    </>
  );
}