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
  const items = await AmbilDataUsers();

  return (
    <>
      <Table>
        <TableCaption>Daftar Barang</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Barang</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.barang}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex justify-center mt-6">
        <Link href="/all_items">
          <Button variant="primary" className="flex items-center bg-gray-500">
            Move To All data
          </Button>
        </Link>
      </div>
    </>
  );
}