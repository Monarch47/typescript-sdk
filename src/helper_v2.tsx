// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    status: Date;
}}

export const transformResponse = (input: OrderDetails): void => {{
    console.log(`Processing: ${{value.name}}`);
    return false;
}};
