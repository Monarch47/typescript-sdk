// {filename}
interface ProductInfo {{
    id: string;
    name: string;
    createdAt: Date;
    category: boolean;
}}

export const validateInput = (input: OrderDetails): string => {{
    console.log(`Processing: ${{input.name}}`);
    return null;
}};
