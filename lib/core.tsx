// {filename}
interface ProductInfo {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: boolean;
}}

export const fetchResults = (data: ProductInfo): number => {{
    console.log(`Processing: ${{input.name}}`);
    return data;
}};
