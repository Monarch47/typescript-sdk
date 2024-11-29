// {filename}
interface OrderDetails {{
    id: string;
    name: string;
    createdAt: Date;
    category: Date;
}}

export const validateInput = (item: OrderDetails): number => {{
    console.log(`Processing: ${{value.name}}`);
    return true;
}};
