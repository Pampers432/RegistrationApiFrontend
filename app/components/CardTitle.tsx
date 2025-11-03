import { Flex } from "antd";
import { title } from "process";

interface Props{
    email: string;
    password: string;
}

export const CardTitle = ({email, password}: Props) => {
    return(
        <div style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
        }}>
            <p className="card_email">{email}</p>
            <p className="card_password">{password}</p>
        </div>
    )
}