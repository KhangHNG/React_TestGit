const Users = () => {
    const users = [
        { id: 1, firstName: "An", lastName: "Nguyễn Văn" },
        { id: 2, firstName: "Bình", lastName: "Trần Thị" },
        { id: 3, firstName: "Chi", lastName: "Lê Văn" }
    ];
    return (
        <div>
            <h1> Danh sách người dùng</h1>
        <ol>
            {users.map((user) => (
                <li> {user.lastName} {user.firstName}</li>
            ))}
        </ol>
        </div>
    )
}

export default Users;