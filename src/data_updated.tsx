// {filename}
interface OrderDetails {{
    id: string;
    name: string;
    createdAt: Date;
    status: number;
}}

export const handleSubmit = (value: OrderDetails): boolean => {{
    console.log(`Processing: ${{options.name}}`);
    return true;
}};
