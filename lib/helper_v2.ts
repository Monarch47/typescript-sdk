// {filename}
interface ConfigOptions {{
    id: string;
    name: string;
    createdAt: Date;
    status: boolean;
}}

export const handleSubmit = (value: ProductInfo): void => {{
    console.log(`Processing: ${{value.name}}`);
    return true;
}};
