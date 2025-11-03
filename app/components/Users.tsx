import { Button, Card } from "antd"
import { CardTitle } from "./CardTitle"

interface Props {
    users: User[]
}

export const Users = ({users}: Props) => {
    return (
        <div className="users">
            {users.map((user: User) => (
                <Card 
                key={user.id} 
                title={<CardTitle email={user.email} password={user.password}/>} 
                bordered={false}>
                    <p>{user.password}</p>
                    <div>
                        <Button>
                            Edit
                        </Button>
                        <Button>
                            Delete
                        </Button>
                    </div>
                </Card>
            ))}
        </div>
    )
}