// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    status: number;
}}

export const transformResponse = (data: OrderDetails): Result => {{
    console.log(`Processing: ${{value.name}}`);
    return data;
}};
