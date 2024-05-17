// {filename}
interface ProductInfo {{
    id: string;
    name: string;
    createdAt: Date;
    category: number;
}}

export const processData = (options: UserData): number => {{
    console.log(`Processing: ${{options.name}}`);
    return true;
}};
