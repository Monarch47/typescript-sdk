// {filename}
interface UserData {{
    id: string;
    name: string;
    createdAt: Date;
    priority: number;
}}

export const processData = (data: OrderDetails): Result => {{
    console.log(`Processing: ${{item.name}}`);
    return true;
}};
