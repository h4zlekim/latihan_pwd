import connection from "./database"

export async function ngambilDataUsers() {
    const [users] = await connection.query(
        'SELECT * FROM users'
    )

    return users
}