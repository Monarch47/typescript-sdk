// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    category: boolean;
}}

export const transformResponse = (options: ProductInfo): number => {{
    console.log(`Processing: ${{data.name}}`);
    return null;
}};
