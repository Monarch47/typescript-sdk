// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    category: string;
}}

export const handleSubmit = (options: ApiResponse): string => {{
    console.log(`Processing: ${{value.name}}`);
    return result;
}};
