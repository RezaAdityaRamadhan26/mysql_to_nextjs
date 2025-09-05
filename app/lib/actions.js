import connection from "./database";

export async function AmbilDataUsers() {
  const [users] = await connection.query(
    'SELECT * FROM users'
);

    return users;
}